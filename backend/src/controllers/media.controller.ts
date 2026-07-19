import { Response } from "express";
import { cloudinary } from "../config/cloudinary";
import { Team } from "../models/Team";
import { sendSuccess, sendError } from "../utils/apiResponse";
import { AuthRequest } from "../middleware/auth";
import { SubscriptionPlan } from "@moment-a-event/shared";

const MAX_MEDIA: Record<SubscriptionPlan, number> = {
  [SubscriptionPlan.BASIC]: 10,
  [SubscriptionPlan.ADVANCED]: 50,
  [SubscriptionPlan.PREMIUM]: Infinity,
};

export const uploadMedia = async (req: AuthRequest, res: Response): Promise<void> => {
  const team = await Team.findOne({ ownerId: req.user!.userId });
  if (!team) { sendError(res, "Team not found", 404); return; }

  const limit = MAX_MEDIA[team.subscription.plan];
  if (team.media.length >= limit) {
    sendError(res, `Your ${team.subscription.plan} plan allows up to ${limit} media items. Please upgrade.`);
    return;
  }

  if (!req.file) { sendError(res, "No file provided"); return; }

  const isVideo = req.file.mimetype.startsWith("video/");
  const result = await cloudinary.uploader.upload_stream(
    {
      resource_type: isVideo ? "video" : "image",
      folder: `moment-a-event/teams/${team.slug}`,
    },
    async (error, result) => {
      if (error || !result) { sendError(res, "Upload failed", 500); return; }

      const mediaItem = {
        url: result.secure_url,
        type: isVideo ? ("video" as const) : ("image" as const),
        uploadedAt: new Date(),
      };

      await Team.findByIdAndUpdate(team._id, { $push: { media: mediaItem } });
      sendSuccess(res, mediaItem, "Media uploaded", 201);
    }
  );

  result.end(req.file.buffer);
};

export const deleteMedia = async (req: AuthRequest, res: Response): Promise<void> => {
  const { mediaIndex } = req.params;
  const team = await Team.findOne({ ownerId: req.user!.userId });
  if (!team) { sendError(res, "Team not found", 404); return; }

  const idx = Number(mediaIndex);
  if (isNaN(idx) || idx < 0 || idx >= team.media.length) {
    sendError(res, "Invalid media index"); return;
  }

  const mediaItem = team.media[idx];
  const publicId = mediaItem.url.split("/").slice(-2).join("/").replace(/\.[^/.]+$/, "");
  await cloudinary.uploader.destroy(publicId, { resource_type: mediaItem.type === "video" ? "video" : "image" });

  team.media.splice(idx, 1);
  await team.save();

  sendSuccess(res, null, "Media deleted");
};
