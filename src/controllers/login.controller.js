import { login } from "../services/login.services.js";

const loginController = async (req, res) => {
    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required",
            });
        }

        const token = await login(email, password);

        res.json({
            success: true,
            message: "Login successful",
            token
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
            error: "Internal Server Error"
        });
    }
}

export { loginController };