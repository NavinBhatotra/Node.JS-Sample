import jwt from "jsonwebtoken";
import { getObject } from "../utils/helper.js";

const authMiddleware = async (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            success: false,
            message: "Authorization header missing or malformed",
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Check if the token exists in Redis
        const getTokenRedis = await getObject(`user:${decoded.id}`)
        if (!getTokenRedis) {
            return res.status(401).json({
                success: false,
                message: "Token has been invalidated or does not exist",
            });
        }

        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token",
        });
    }
}

export default authMiddleware;