import { Router } from "express";
import authRoutes from "./auth.routes";
import teamRoutes from "./team.routes";
import postRoutes from "./post.routes";
import reviewRoutes from "./review.routes";
import quoteRoutes from "./quote.routes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/teams", teamRoutes);
router.use("/posts", postRoutes);
router.use("/reviews", reviewRoutes);
router.use("/quotes", quoteRoutes);

export default router;
