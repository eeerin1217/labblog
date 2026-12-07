import BlogPost from "../models/blogPostModel.js";
import mongoose from "mongoose";

export const getAllPosts = async (req, res) => {
    try {
        const posts = await BlogPost.find({}).sort({ createdAt: -1 });
        return res.status(200).json(posts);
    } catch (err) {
        return res.status(500).json({ error: "Failed to fetch posts", details: err.message });
    }
};

export const getPostById = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid post ID" });
        }
        const post = await BlogPost.findById(id);
        if (!post) return res.status(404).json({ message: "Post not found" });
        return res.status(200).json(post);
    } catch (err) {
        return res.status(500).json({ error: "Failed to fetch post", details: err.message });
    }
};

export const createPost = async (req, res) => {
    try {
        let { title, content, author } = req.body;

        if (!title || !content || !author) {
            return res
                .status(400)
                .json({ message: "All fields (title, content, author) are required" });
        }

        const newPost = new BlogPost({
            title: title.trim(),
            content: content.trim(),
            author: author.trim(),
        });
        await newPost.save();

        return res.status(201).json({ message: "Post created successfully", post: newPost });
    } catch (err) {
        return res.status(500).json({ error: "Failed to create post", details: err.message });
    }
};

export const updatePost = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid post ID" });
        }
        const post = await BlogPost.findById(id);
        if (!post) return res.status(404).json({ message: "Post not found" });

        if (req.body.title) post.title = req.body.title.trim();
        if (req.body.content) post.content = req.body.content.trim();
        await post.save();

        return res.status(200).json({ message: "Post updated successfully", post });
    } catch (err) {
        return res.status(500).json({ error: "Failed to update post", details: err.message });
    }
};

export const deletePost = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid post ID" });
        }
        const post = await BlogPost.findByIdAndDelete(id);
        if (!post) return res.status(404).json({ message: "Post not found" });
        return res.status(200).json({ message: "Post deleted successfully" });
    } catch (err) {
        return res.status(500).json({ error: "Failed to delete post", details: err.message });
    }
};