import pinoHttp from "pino-http";
import logger from "../utils/logger.js";
import crypto from "crypto";

const loggerMiddleware = pinoHttp({
    logger,

    genReqId: (req) => {
        return req.headers["x-request-id"] || crypto.randomUUID();
    },

    customLogLevel: (req, res, err) => {
        if (err || res.statusCode >= 500) return "error";
        if (res.statusCode >= 400) return "warn";
        return "info";
    },

    customProps: (req) => ({
        userId: req.user?.id || "anonymous",
        ip: req.ip,
    }),

    serializers: {
        req: (req) => ({
            method: req.method,
            url: req.url,
            query: req.query,
            params: req.params,
            requestId: req.id,
            userAgent: req.headers["user-agent"],
        }),
        res: (res) => ({
            statusCode: res.statusCode,
        }),
        err: (err) => ({
            type: err.type,
            message: err.message,
            stack: err.stack,
        }),
    },
});

export default loggerMiddleware;
