import express from "express";
import userRoutes from "./routes/user.routes.js";
import cors from "cors";
import { corsOptions } from "./constants/cors.js";
import { envSetup, startServer } from "./utils/helper.js";

// Create an instance of the Express application
const app = express();

//Middleware
app.use(cors(corsOptions));
app.use(express.json());

//Routes
app.use("/api/users", userRoutes);

// Setup environment variables
envSetup();

// Start the server
startServer(app);