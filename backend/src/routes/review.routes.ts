import { Router } from "express";
import { authenticate } from "../middleware/auth";
import { createReview, getTeamReviews } from "../controllers/review.controller";

const router = Router();

router.get("/team/:teamId", getTeamReviews);
router.post("/", authenticate, createReview);

export default router;
