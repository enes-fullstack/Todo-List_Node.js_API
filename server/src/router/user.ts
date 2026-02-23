import express from "express";
const router = express.Router();

import * as userController from "../controller/user.js";
import { authMiddleware } from "../middleware/userAuth.js";
import * as rateLimit from "../security/rateLimit.js";

router.put("/todo/:id", rateLimit.postLimiter, authMiddleware, userController.todo_update);

router.delete("/todo/:id", rateLimit.postLimiter, authMiddleware, userController.todo_delete);

router.post("/todo/", rateLimit.postLimiter, authMiddleware, userController.todo_create);

router.get("/todos", rateLimit.getLimiter, authMiddleware, userController.todos_get);

router.get("/", rateLimit.getLimiter, userController.home_get);

export default router;
