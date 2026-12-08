import mongoose from "mongoose";
import { connectRedis, redisClient } from './config/redis.js';
import { connectDB } from './config/database.js';
import { envSetup } from "./utils/helper.js";

const startServer = async () => {
    try {

        // Setup environment variables
        envSetup();

        await connectDB(); // Ensure the database is connected before starting the server
        await connectRedis(); // Ensure Redis is connected before starting the server

        const PORT = process.env.PORT || 3000;

        const { default: app } = await import("./app.js"); // Import app only after Redis connects

        const server = app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        })

        // Graceful shutdown
        const shutdown = async () => {
            console.log("Shutting down server...");

            server.close(async () => {
                await mongoose.disconnect();
                await redisClient.quit();
                process.exit(0);
            });
        };

        process.on("SIGINT", shutdown);
        process.on("SIGTERM", shutdown);

    } catch (error) {
        console.error("Error starting the server:", error);
        process.exit(1);
    }
}

startServer();