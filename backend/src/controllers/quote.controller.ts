import { Response } from "express";
import { Quote } from "../models/Quote";
import { Team } from "../models/Team";
import { User } from "../models/User";
import { sendSuccess, sendError } from "../utils/apiResponse";
import { AuthRequest } from "../middleware/auth";
import { QuoteStatus } from "@moment-a-event/shared";

export const createQuote = async (req: AuthRequest, res: Response): Promise<void> => {
  const { teamId, eventDate, eventLocation, guestCount, message } = req.body;

  const [team, user] = await Promise.all([
    Team.findById(teamId),
    User.findById(req.user!.userId),
  ]);

  if (!team) { sendError(res, "Team not found", 404); return; }
  if (!user) { sendError(res, "User not found", 404); return; }
  if (!user.phone) { sendError(res, "Please add a phone number to your profile before sending a quote"); return; }

  const quote = await Quote.create({
    teamId, teamName: team.name,
    userId: user._id, userName: user.name,
    userPhone: user.phone, userEmail: user.email,
    category: team.category,
    eventDate, eventLocation, guestCount, message,
  });

  sendSuccess(res, quote, "Quote request sent", 201);
};

export const getMyQuotes = async (req: AuthRequest, res: Response): Promise<void> => {
  const quotes = await Quote.find({ userId: req.user!.userId }).sort({ createdAt: -1 });
  sendSuccess(res, quotes);
};

export const getTeamQuotes = async (req: AuthRequest, res: Response): Promise<void> => {
  const team = await Team.findOne({ ownerId: req.user!.userId });
  if (!team) { sendError(res, "Team not found", 404); return; }

  const { status } = req.query;
  const filter: Record<string, unknown> = { teamId: team._id };
  if (status) filter.status = status;

  const quotes = await Quote.find(filter).sort({ createdAt: -1 });
  sendSuccess(res, quotes);
};

export const respondToQuote = async (req: AuthRequest, res: Response): Promise<void> => {
  const team = await Team.findOne({ ownerId: req.user!.userId });
  if (!team) { sendError(res, "Team not found", 404); return; }

  const quote = await Quote.findOneAndUpdate(
    { _id: req.params.quoteId, teamId: team._id },
    { $set: { status: QuoteStatus.RESPONDED, teamResponse: req.body.response } },
    { new: true }
  );
  if (!quote) { sendError(res, "Quote not found", 404); return; }
  sendSuccess(res, quote, "Response sent");
};
