import path from 'path';
import dotenv from 'dotenv';
import { fileURLToPath } from "node:url";
import { redisClient } from '../config/redis.js';
import logger from './logger.js';

const envSetup = () => {
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);

    const env = process.env.NODE_ENV || "development";

    const envPath = path.resolve(
        __dirname,
        "../../env",
        `.env.${env}`
    );

    const result = dotenv.config({ path: envPath });

    if (result.error) {
        throw new Error(
            `Failed to load environment file: ${envPath}`,
            { cause: result.error }
        );
    }

    logger.info(`Environment loaded: ${env}`);

    return process.env;
};


// Save an object
const setObject = async (key, value, expirySeconds = 3600) => {
    await redisClient.set(
        key,
        JSON.stringify(value),
        {
            EX: expirySeconds
        }
    );
};

// Get an object
const getObject = async (key) => {
    const data = await redisClient.get(key);

    if (!data) {
        return null;
    }

    return JSON.parse(data);
};

// Delete an object
const deleteObject = async (key) => {
    return await redisClient.del(key);
};

export { envSetup, setObject, getObject, deleteObject };