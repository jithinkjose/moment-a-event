import { Router } from "express";
import { authenticate, requireRole } from "../middleware/auth";
import { UserRole } from "@moment-a-event/shared";
import {
  registerTeam,
  getTeamBySlug,
  getMyTeam,
  updateTeam,
  searchTeams,
} from "../controllers/team.controller";

const router = Router();

router.get("/search", searchTeams);
router.get("/me", authenticate, getMyTeam);
router.get("/:slug", getTeamBySlug);
router.post("/", authenticate, registerTeam);
router.patch("/me", authenticate, requireRole(UserRole.TEAM_OWNER), updateTeam);

export default router;
