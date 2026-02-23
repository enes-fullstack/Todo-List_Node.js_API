import express from "express";
const router = express.Router();

import * as authController from "../controller/auth.js";
import { authMiddleware } from "../middleware/userAuth.js";
import * as rateLimit from "../security/rateLimit.js";

router.post("/login", rateLimit.postLimiter, authController.login_post);

router.post("/signup", rateLimit.postLimiter, authController.signup_post);

router.post("/refresh", rateLimit.postLimiter, authController.refresh_post);

router.post("/reset-password/:token", rateLimit.emailLimiter, authController.newPassword_post);

router.post("/reset-password", rateLimit.emailLimiter, authController.resetPassword_post);

router.post("/logout", rateLimit.postLimiter, authMiddleware, authController.logout_post);

export default router;
