import express from "express";
import userRoutes from "./routes/user.routes.js";
import loginRoutes from "./routes/login.routes.js";
import cors from "cors";
import { corsOptions } from "./constants/cors.js";
import authMiddleware from "./middleware/authMiddleware.js";
import rateLimiter from "./middleware/rateLimiter.js";
import loggerMiddleware from "./middleware/loggerMiddleware.js";
import helmet from "helmet";

// Create an instance of the Express application
const app = express();

// Security middleware
app.use(helmet());

//Middleware
app.use(cors(corsOptions));
app.use(express.json());
app.use(loggerMiddleware); // Add the logger middleware to log requests


// Apply rate limiting to API routes
app.use("/api", rateLimiter);

//Routes
app.use("/api", loginRoutes);
app.use("/api/users", authMiddleware, userRoutes);

export default app;