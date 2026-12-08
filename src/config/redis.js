import { createClient } from 'redis';
import logger from '../utils/logger.js';

const redisClient = createClient({
    url: process.env.REDIS_URL
});

redisClient.on("error", (error) => {
    logger.error({
        err: new Error("Redis connection error"),
        operation: "Redis Error",
    })
});

const connectRedis = async () => {
    try {
        if (!redisClient.isOpen) {
            await redisClient.connect();
        }
        logger.info("Connected to Redis");
    } catch (error) {
        logger.error({
            err: new Error("Redis connection error"),
            operation: "Redis connection",
        })
    }
}

export { redisClient, connectRedis };