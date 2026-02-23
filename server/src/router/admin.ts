import express from "express";
const router = express.Router();

import * as adminController from "../controller/admin.js";
import { authMiddleware } from "../middleware/userAuth.js";
import { adminMiddleware } from "../middleware/adminAuth.js";
import * as rateLimiter from "../security/rateLimit.js";

// logs
router.get("/log/:userId", rateLimiter.getLimiter, authMiddleware, adminMiddleware, adminController.userLog_get);

router.get("/logs/:level", rateLimiter.getLimiter, authMiddleware, adminMiddleware, adminController.log_get);

router.get("/logs", rateLimiter.getLimiter, authMiddleware, adminMiddleware, adminController.logs_get);

// todos
router.delete("/todo/:id", rateLimiter.postLimiter, authMiddleware, adminMiddleware, adminController.todo_delete);

router.get("/todos",  rateLimiter.getLimiter, authMiddleware, adminMiddleware, adminController.todos_get);

// users
router.delete("/user/:id",  rateLimiter.postLimiter, authMiddleware, adminMiddleware, adminController.user_delete);

router.put("/user/:id",  rateLimiter.postLimiter, authMiddleware, adminMiddleware, adminController.user_update);

router.get("/user/:id",  rateLimiter.getLimiter, authMiddleware, adminMiddleware, adminController.user_get);

router.get("/users",  rateLimiter.getLimiter, authMiddleware, adminMiddleware, adminController.users_get);

export default router;
