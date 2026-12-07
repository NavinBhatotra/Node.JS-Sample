import mongoose from "mongoose";

const connectDB = async () => {
    try {

        const moongoDBURI = process.env.MONGO_URI

        if (!moongoDBURI) {
            throw new Error("MONGO_URI is not defined in the environment variables");
        }

        await mongoose.connect(moongoDBURI, {
            serverSelectionTimeoutMS: 10000,
            connectTimeoutMS: 10000,
            socketTimeoutMS: 45000,
            maxPoolSize: 10,
            minPoolSize: 2,
            autoIndex: process.env.NODE_ENV !== "production"
        });

        console.log("MongoDB connected successfully");

    } catch (error) {
        throw new Error(`Error connecting to the database: ${error.message}`);
    }
}

mongoose.connection.on("error", (err) => {
    console.error(`MongoDB connection error: ${err}`);
    process.exit(1);
});

mongoose.connection.on("disconnected", () => {
    console.warn("MongoDB disconnected. Attempting to reconnect...");
});

export { connectDB };