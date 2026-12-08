import express from "express";
import userRoutes from "./routes/user.routes.js";
import loginRoutes from "./routes/login.routes.js";
import cors from "cors";
import { corsOptions } from "./constants/cors.js";
import { envSetup, startServer } from "./utils/helper.js";
import authMiddleware from "./middleware/authMiddleware.js";

// Create an instance of the Express application
const app = express();

//Middleware
app.use(cors(corsOptions));
app.use(express.json());

//Routes
app.use("/api", loginRoutes);
app.use("/api/users", authMiddleware, userRoutes);

// Setup environment variables
envSetup();

// Start the server
startServer(app);