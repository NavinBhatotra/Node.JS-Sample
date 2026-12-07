import path from 'path';
import dotenv from 'dotenv';
import mongoose from "mongoose";
import { fileURLToPath } from "node:url";
import { connectDB } from "../config/database.js";

const startServer = async (app) => {
    try {
        await connectDB(); // Ensure the database is connected before starting the server

        const PORT = process.env.PORT || 3000;

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        })

        // Graceful shutdown
        const shutdown = async () => {
            console.log("Shutting down server...");

            server.close(async () => {
                await mongoose.disconnect();
                process.exit(0);
            });
        };

        process.on("SIGINT", shutdown);
        process.on("SIGTERM", shutdown);

    } catch (error) {
        console.error("Error starting the server:", error);
    }
}

const envSetup = () => {
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);
    const env = process.env.NODE_ENV || 'development';
    const envPath = path.resolve(__dirname, '..', 'env', `.env.${env}`);
    dotenv.config({ path: envPath });
    console.log(`Environment: ${env}`);
}

export { startServer, envSetup };