import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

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
        const token = jwt.sign({ id: user._id, role: user.role, firstName: user.firstName, lastName: user.lastName }, process.env.JWT_SECRET, { expiresIn: "1h" });
        return token;
    } catch (error) {
        console.error("Error during login:", error);
        throw new Error("Failed to login");
    }
}

export { login };