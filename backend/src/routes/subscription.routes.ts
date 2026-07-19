import { Router } from "express";
import { authenticate, requireRole } from "../middleware/auth";
import { UserRole } from "@moment-a-event/shared";
import { upgradeSubscription, getSubscription } from "../controllers/subscription.controller";

const router = Router();

router.get("/", authenticate, requireRole(UserRole.TEAM_OWNER), getSubscription);
router.post("/upgrade", authenticate, requireRole(UserRole.TEAM_OWNER), upgradeSubscription);

export default router;
