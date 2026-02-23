import { createLogger, format } from "winston";
import DBTransport from "./dbTransport.js";

const { combine, timestamp, json } = format;

const logger = createLogger({
    level: "debug",
    format: combine(
        timestamp(),
        json()
    ),
    transports: [
        new DBTransport()
    ]
});

export default logger;