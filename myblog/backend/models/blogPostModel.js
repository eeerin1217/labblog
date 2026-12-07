import mongoose from "mongoose";

const blogPostSchema = new mongoose.Schema(
    {
        title: { type: String, required: true, trim: true },
        content: { type: String, required: true },
        author: { type: String, required: true },
    },
    { timestamps: true }
);

export default mongoose.model("BlogPost", blogPostSchema);