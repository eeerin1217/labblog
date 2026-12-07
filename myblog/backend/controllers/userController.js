import User from "../models/userModel.js";

export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select("-__v");
        return res.status(200).json(users);
    } catch (err) {
        return res.status(500).json({ error: "Failed to fetch users", details: err.message });
    }
};