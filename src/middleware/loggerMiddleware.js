
import pinoHttp from "pino-http"
import logger from "../utils/logger.js"
import crypto from "crypto"

const loggerMiddleware = pinoHttp({
    logger,

    // Generate a unique request ID
    genReqId: (req) => {
        return req.headers["x-request-id"] ||
            crypto.randomUUID();
    },

    // Customize request logging
    customLogLevel: (req, res, err) => {
        if (err || res.statusCode >= 500) return "error";
        if (res.statusCode >= 400) return "warn";
        return "info";
    },

    // Add custom properties
    customProps: (req) => ({
        userId: req.user?.id || "anonymous",
    }),

    // Avoid logging sensitive request data
    serializers: {
        req: (req) => ({
            method: req.method,
            url: req.url,
            requestId: req.id,
        }),
    },
});

export default loggerMiddleware;
