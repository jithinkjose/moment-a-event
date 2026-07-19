import { Response } from "express";
import slugify from "slugify";
import { Team } from "../models/Team";
import { sendSuccess, sendError } from "../utils/apiResponse";
import { AuthRequest } from "../middleware/auth";
import { UserRole, SubscriptionPlan, SubscriptionStatus } from "@moment-a-event/shared";
import { User } from "../models/User";

export const registerTeam = async (req: AuthRequest, res: Response): Promise<void> => {
  const { name, category, tagline, description, phone, email, website, location, tags } = req.body;
  const slug = slugify(name, { lower: true, strict: true });

  const existing = await Team.findOne({ slug });
  if (existing) { sendError(res, "A team with this name already exists"); return; }

  const team = await Team.create({
    ownerId: req.user!.userId,
    name, slug, category, tagline, description, phone, email, website,
    location, tags: tags ?? [],
    subscription: {
      plan: SubscriptionPlan.BASIC,
      status: SubscriptionStatus.TRIAL,
      startDate: new Date(),
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      billingCycle: "monthly",
    },
  });

  // Upgrade the user role to team_owner
  await User.findByIdAndUpdate(req.user!.userId, { role: UserRole.TEAM_OWNER });

  sendSuccess(res, team, "Team registered successfully", 201);
};

export const getTeamBySlug = async (req: AuthRequest, res: Response): Promise<void> => {
  const team = await Team.findOne({ slug: req.params.slug, isActive: true });
  if (!team) { sendError(res, "Team not found", 404); return; }
  sendSuccess(res, team);
};

export const getMyTeam = async (req: AuthRequest, res: Response): Promise<void> => {
  const team = await Team.findOne({ ownerId: req.user!.userId });
  if (!team) { sendError(res, "You have not registered a team yet", 404); return; }
  sendSuccess(res, team);
};

export const updateTeam = async (req: AuthRequest, res: Response): Promise<void> => {
  const team = await Team.findOneAndUpdate(
    { ownerId: req.user!.userId },
    { $set: req.body },
    { new: true, runValidators: true }
  );
  if (!team) { sendError(res, "Team not found", 404); return; }
  sendSuccess(res, team, "Team updated");
};

export const searchTeams = async (req: AuthRequest, res: Response): Promise<void> => {
  const { category, city, state, query, minRating, page = 1, limit = 12, sortBy = "featured" } = req.query;

  const filter: Record<string, unknown> = { isActive: true };
  if (category) filter.category = category;
  if (city) filter["location.city"] = new RegExp(city as string, "i");
  if (state) filter["location.state"] = new RegExp(state as string, "i");
  if (minRating) filter.rating = { $gte: Number(minRating) };
  if (query) filter.$text = { $search: query as string };

  const sortMap: Record<string, Record<string, unknown>> = {
    featured: { "subscription.plan": -1, rating: -1 },
    rating: { rating: -1 },
    newest: { createdAt: -1 },
  };
  const sort = sortMap[sortBy as string] ?? sortMap.featured;

  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Team.find(filter).sort(sort).skip(skip).limit(Number(limit)),
    Team.countDocuments(filter),
  ]);

  sendSuccess(res, {
    items,
    total,
    page: Number(page),
    limit: Number(limit),
    totalPages: Math.ceil(total / Number(limit)),
  });
};
