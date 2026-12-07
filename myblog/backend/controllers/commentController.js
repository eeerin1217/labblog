import Comment from "../models/commentModel.js";
import asyncHandler from "express-async-handler";

export const createComment = asyncHandler(async (req, res) => {
    const { postId, content } = req.body;

    if (!req.user) {
        res.status(401);
        throw new Error("Unauthorized: User data missing");
    }

    if (!postId || !content) {
        res.status(400);
        throw new Error("Post ID and comment content are required.");
    }

    const comment = new Comment({
        post: postId,
        user: req.user._id,
        author: req.user.username || req.user.email,
        content: content.trim(),
    });

    const createdComment = await comment.save();

    res.status(201).json({
        message: "Comment posted successfully",
        comment: createdComment,
    });
});

export const getCommentsByPostId = asyncHandler(async (req, res) => {
    const { postId } = req.params;
    const comments = await Comment.find({ post: postId }).sort({ createdAt: -1 });
    res.json(comments);
});

export const getAllComments = asyncHandler(async (req, res) => {
    const comments = await Comment.find({}).sort({ createdAt: -1 });
    res.json(comments);
});