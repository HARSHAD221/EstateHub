import pino from "pino";

import { env } from "../config/env.config";

const logger = pino({
    level : env.NODE_ENV === "development" ? "debug" : "info",
    transport : 
    env.NODE_ENV === "development" 
    ? {
        target : "pino-pretty",
        options : {
            colorize : true,
            translateTime :"UTC:yyyy-MM-dd HH:mm:ss",
            ignore : "pid,hostname",
        },
    }
    : undefined,
})

export default logger;