// IMPORT LIBRARY
import "dotenv/config";
import express, { urlencoded } from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";

// IMPORT FILE
import user from "./router/user.js";
import auth from "./router/auth.js";
import admin from "./router/admin.js";
import { documentation } from "./controller/documentation.js";
import { notFound, error } from "./middleware/error.js";
import logger from "./log/logger.js";

// DATABASE
import { sequelize, connection } from "./database/connection.js";
import "./models/todo.js";
import "./models/user.js";
import relationship from "./database/relationship.js";
import dummyData from "./database/dummyData.js";

// PROMISE CHAIN
(async (): Promise<void> => {
    try {
        await connection();
        relationship;
        await sequelize.sync({ alter: false }); // force: true - alter: false
        // await dummyData();
    } catch (err) {
        logger.error("Promise zincirinde hata oluştu.", { error: err.message });
        console.log("Promise zincirinde hata oluştu.");
        process.exit(1);
    };
})();

// MIDDLEWARES
const app = express();
app.set("trust proxy", 1);
app.use(helmet());
app.use(compression());
app.use(cors({
    origin: "*",
    methods: ["GET", "POST","PUT","DELETE"]
}));
app.use(express.json({ limit: "10kb" }));
app.use(urlencoded({ limit: "10kb", extended: true }));
app.use(express.static("public"));

// ROUTERS
app.use("/api/admin", admin);
app.use("/api", user);
app.use("/api", auth);
app.get("/", documentation);
app.use(notFound);
app.use(error);

// SERVER
const port: number = process.env.PORT ? Number(process.env.PORT) : 3000
app.listen(port, "127.0.0.1", () => { console.log(`Server is running on port ${port}`) });
