import Transport from "winston-transport";
import Log from "../models/log.js";

class DBTransport extends Transport {
    async log(info, callback) {
        try {
            const { level, message, timestamp, ...rest } = info;

            await Log.create({
                level,
                message,
                meta: Object.keys(rest).length ? rest : null,
                timestamp: timestamp ? new Date(timestamp) : new Date()
            });

            callback();
        } catch (err) {
            console.error("Log kaydedilirken hata oluştu:", err);
            callback(err);
        }
    }
}

export default DBTransport;
