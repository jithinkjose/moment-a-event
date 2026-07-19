import { Response } from "express";
import { Post } from "../models/Post";
import { Team } from "../models/Team";
import { sendSuccess, sendError } from "../utils/apiResponse";
import { AuthRequest } from "../middleware/auth";

export const createPost = async (req: AuthRequest, res: Response): Promise<void> => {
  const team = await Team.findOne({ ownerId: req.user!.userId });
  if (!team) { sendError(res, "Team not found", 404); return; }

  const post = await Post.create({ teamId: team._id, content: req.body.content, media: req.body.media ?? [] });
  sendSuccess(res, post, "Post created", 201);
};

export const getTeamPosts = async (req: AuthRequest, res: Response): Promise<void> => {
  const { teamId } = req.params;
  const page = Number(req.query.page ?? 1);
  const limit = Number(req.query.limit ?? 10);
  const skip = (page - 1) * limit;

  const [items, total] = await Promise.all([
    Post.find({ teamId, isPublished: true }).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Post.countDocuments({ teamId, isPublished: true }),
  ]);

  sendSuccess(res, { items, total, page, limit, totalPages: Math.ceil(total / limit) });
};

export const deletePost = async (req: AuthRequest, res: Response): Promise<void> => {
  const team = await Team.findOne({ ownerId: req.user!.userId });
  if (!team) { sendError(res, "Team not found", 404); return; }

  const post = await Post.findOneAndDelete({ _id: req.params.postId, teamId: team._id });
  if (!post) { sendError(res, "Post not found", 404); return; }
  sendSuccess(res, null, "Post deleted");
};
