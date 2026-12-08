
import pino from "pino";
import { LOG_LEVEL } from "../constants/logger.js";

const logger = pino({
    level: LOG_LEVEL,

    base: {
        service: process.env.SERVICE_NAME || "node-api",
        environment: process.env.NODE_ENV || "development"
    },

    timestamp: pino.stdTimeFunctions.isoTime,

    redact: {
        paths: [
            "password",
            "token",
            "authorization",
            "req.headers.authorization",
            "body.password",
            "body.token"
        ],
        censor: "[REDACTED]"
    }
});

export default logger;
