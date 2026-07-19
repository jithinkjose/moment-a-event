import { Router } from "express";
import multer from "multer";
import { authenticate, requireRole } from "../middleware/auth";
import { UserRole } from "@moment-a-event/shared";
import { uploadMedia, deleteMedia } from "../controllers/media.controller";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 50 * 1024 * 1024 }, // 50 MB
  fileFilter: (_req, file, cb) => {
    const allowed = ["image/jpeg", "image/png", "image/webp", "video/mp4", "video/quicktime"];
    cb(null, allowed.includes(file.mimetype));
  },
});

const router = Router();

router.post("/", authenticate, requireRole(UserRole.TEAM_OWNER), upload.single("file"), uploadMedia);
router.delete("/:mediaIndex", authenticate, requireRole(UserRole.TEAM_OWNER), deleteMedia);

export default router;
