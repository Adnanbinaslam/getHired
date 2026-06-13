import express from "express";
import multer from "multer";
import { optimizeResume } from "../controllers/resumeController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

const storage = multer.memoryStorage();

export const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});


router.post("/optimize", protect, upload.single("resume"), optimizeResume);

export default router;