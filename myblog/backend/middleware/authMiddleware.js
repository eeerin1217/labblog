import jwt from "jsonwebtoken";
import User from "../models/userModel.js";

const JWT_FALLBACK_SECRET = "insecure-test-secret";

export const protect = async (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Unauthorized: No token" });
    }

    const token = authHeader.split(" ")[1];

    try {
        const secret = process.env.JWT_SECRET || JWT_FALLBACK_SECRET;
        const decoded = jwt.verify(token, secret);

        req.user = await User.findById(decoded.id).select("-password");

        if (!req.user) {
            return res
                .status(401)
                .json({ message: "Unauthorized: User ID not found in database." });
        }

        next();
    } catch (error) {
        console.error("TOKEN VERIFICATION FAILURE:", error.message);
        return res.status(401).json({ message: "Unauthorized: Invalid or expired token" });
    }
};

export const admin = (req, res, next) => {
    if (!req.user || req.user.role !== "admin") {
        return res.status(403).json({
            message: "Forbidden: Admin access required to perform this action.",
        });
    }
    next();
};