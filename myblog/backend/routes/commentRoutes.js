import express from "express";
import {
    createComment,
    getCommentsByPostId,
    getAllComments,
} from "../controllers/commentController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/").post(protect, createComment).get(protect, admin, getAllComments);
router.route("/:postId").get(getCommentsByPostId);

export default router;