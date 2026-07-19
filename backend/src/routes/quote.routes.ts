import { Router } from "express";
import { authenticate, requireRole } from "../middleware/auth";
import { UserRole } from "@moment-a-event/shared";
import { createQuote, getMyQuotes, getTeamQuotes, respondToQuote } from "../controllers/quote.controller";

const router = Router();

router.post("/", authenticate, createQuote);
router.get("/my", authenticate, getMyQuotes);
router.get("/team", authenticate, requireRole(UserRole.TEAM_OWNER), getTeamQuotes);
router.patch("/:quoteId/respond", authenticate, requireRole(UserRole.TEAM_OWNER), respondToQuote);

export default router;
