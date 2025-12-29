import express from "express";
import {
  addMovieController,
  updateMovieController,
  deleteMovieController,
  getMoviesController,
} from "../controllers/movieController.js";
import { protect, adminOnly } from "../middleware/authmiddleware.js";
import { upload } from "../middleware/upload.js"; // multer

const router = express.Router();

router.get("/", getMoviesController);
router.post("/", protect, adminOnly, upload.single("poster"), addMovieController);
router.put("/:id", protect, adminOnly, upload.single("poster"), updateMovieController);
router.delete("/:id", protect, adminOnly, deleteMovieController);

export default router;
