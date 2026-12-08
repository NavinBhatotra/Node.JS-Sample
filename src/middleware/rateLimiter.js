import { rateLimit } from 'express-rate-limit';
import { RedisStore } from 'rate-limit-redis';
import { redisClient } from '../config/redis.js';

const rateLimiter = rateLimit({
    windowMs: process.env.RATE_LIMIT_WINDOW * 60 * 1000, // 1 minute

    limit: process.env.RATE_LIMIT_MAX, // Maximum requests

    standardHeaders: "draft-8",

    legacyHeaders: false,

    store: new RedisStore({
        sendCommand: (...args) =>
            redisClient.sendCommand(args)
    }),

    message: {
        success: false,
        message: "Too many requests. Please try again later."
    }
})

export default rateLimiter;