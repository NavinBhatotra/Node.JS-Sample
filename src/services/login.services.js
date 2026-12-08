import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import { JWT_TOKEN_EXPIRATION, TOKEN_EXPIRATION_TIME } from "../constants/time.js";
import { deleteObject, getObject, setObject } from "../utils/helper.js";
import logger from "../utils/logger.js";

const login = async (email, password) => {
    try {
        const user = await User.findOne({ email, isActive: true }).select("+password")

        if (!user) {
            throw new Error("User not found");
        }

        if (!await user.comparePassword(password)) {
            throw new Error("Invalid credentials");
        }

        //Generate a JWT token
        const getToken = await getObject(`user:${user._id}`)
        if (getToken !== null) {
            return getToken.token; // Return the existing token if it exists in Redis
        } else {
            const token = jwt.sign({ id: user._id, role: user.role, firstName: user.firstName, lastName: user.lastName }, process.env.JWT_SECRET, { expiresIn: JWT_TOKEN_EXPIRATION });
            await setObject(`user:${user._id}`, { token, user }, TOKEN_EXPIRATION_TIME); // Store the token and user data in Redis with a 1-hour expiration
            return token;
        }
    } catch (error) {
        logger.error({
            err: new Error("Error during login"),
            operation: "User Login",
        })
        throw new Error("Failed to login");
    }
}

const logout = async (userId) => {
    try {
        const result = await deleteObject(`user:${userId}`);
        return result;
    } catch (error) {
        logger.error({
            err: new Error("Error during logout"),
            operation: "User Logout",
        })
        throw new Error("Failed to logout");
    }
}

export { login, logout };