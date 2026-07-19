import { Router } from "express";
import { authenticate, requireRole } from "../middleware/auth";
import { UserRole } from "@moment-a-event/shared";
import { createPost, getTeamPosts, deletePost } from "../controllers/post.controller";

const router = Router();

router.get("/team/:teamId", getTeamPosts);
router.post("/", authenticate, requireRole(UserRole.TEAM_OWNER), createPost);
router.delete("/:postId", authenticate, requireRole(UserRole.TEAM_OWNER), deletePost);

export default router;
