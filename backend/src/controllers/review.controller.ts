import { Response } from "express";
import { Review } from "../models/Review";
import { Team } from "../models/Team";
import { sendSuccess, sendError } from "../utils/apiResponse";
import { AuthRequest } from "../middleware/auth";

export const createReview = async (req: AuthRequest, res: Response): Promise<void> => {
  const { teamId, rating, comment } = req.body;

  const team = await Team.findById(teamId);
  if (!team) { sendError(res, "Team not found", 404); return; }

  const existing = await Review.findOne({ teamId, userId: req.user!.userId });
  if (existing) { sendError(res, "You have already reviewed this team"); return; }

  const review = await Review.create({
    teamId, userId: req.user!.userId,
    userName: req.body.userName, userAvatar: req.body.userAvatar,
    rating, comment,
  });

  // Recalculate team rating
  const stats = await Review.aggregate([
    { $match: { teamId: team._id } },
    { $group: { _id: null, avgRating: { $avg: "$rating" }, count: { $sum: 1 } } },
  ]);
  if (stats.length > 0) {
    await Team.findByIdAndUpdate(teamId, {
      rating: Math.round(stats[0].avgRating * 10) / 10,
      reviewCount: stats[0].count,
    });
  }

  sendSuccess(res, review, "Review submitted", 201);
};

export const getTeamReviews = async (req: AuthRequest, res: Response): Promise<void> => {
  const { teamId } = req.params;
  const page = Number(req.query.page ?? 1);
  const limit = Number(req.query.limit ?? 10);
  const skip = (page - 1) * limit;

  const [items, total] = await Promise.all([
    Review.find({ teamId }).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Review.countDocuments({ teamId }),
  ]);

  sendSuccess(res, { items, total, page, limit, totalPages: Math.ceil(total / limit) });
};
