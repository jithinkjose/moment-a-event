import { Response } from "express";
import { Team } from "../models/Team";
import { sendSuccess, sendError } from "../utils/apiResponse";
import { AuthRequest } from "../middleware/auth";
import { SubscriptionBillingCycle, SubscriptionPlan, SubscriptionStatus } from "@moment-a-event/shared";

const PLAN_DURATIONS_MS: Record<SubscriptionBillingCycle, number> = {
  [SubscriptionBillingCycle.MONTHLY]: 30 * 24 * 60 * 60 * 1000,
  [SubscriptionBillingCycle.YEARLY]: 365 * 24 * 60 * 60 * 1000,
};

export const upgradeSubscription = async (req: AuthRequest, res: Response): Promise<void> => {
  const { plan, billingCycle } = req.body as { plan: SubscriptionPlan; billingCycle: SubscriptionBillingCycle };

  if (!Object.values(SubscriptionPlan).includes(plan)) {
    sendError(res, "Invalid plan"); return;
  }
  if (!Object.values(SubscriptionBillingCycle).includes(billingCycle)) {
    sendError(res, "Invalid billing cycle"); return;
  }

  const startDate = new Date();
  const endDate = new Date(startDate.getTime() + PLAN_DURATIONS_MS[billingCycle]);

  const team = await Team.findOneAndUpdate(
    { ownerId: req.user!.userId },
    {
      $set: {
        "subscription.plan": plan,
        "subscription.status": SubscriptionStatus.ACTIVE,
        "subscription.startDate": startDate,
        "subscription.endDate": endDate,
        "subscription.billingCycle": billingCycle,
      },
    },
    { new: true }
  );

  if (!team) { sendError(res, "Team not found", 404); return; }

  sendSuccess(res, team.subscription, "Subscription updated");
};

export const getSubscription = async (req: AuthRequest, res: Response): Promise<void> => {
  const team = await Team.findOne({ ownerId: req.user!.userId }, "subscription");
  if (!team) { sendError(res, "Team not found", 404); return; }
  sendSuccess(res, team.subscription);
};
