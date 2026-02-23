import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import config from "../config/config.js";

type JwtPayload = {
    id: number;
    username: string;
    role: string;
};

// Sadece giriş yapan kullanıcıların erişebilieceği sayfaları giriş yapmayan kullanıcıların girmesini engelleyen middleware
export const authMiddleware = (req: Request, res: Response, next: NextFunction): void => {
    const authHeader = req.headers["authorization"];
    const token = authHeader?.split(" ")[1];

    if (!token) {
        res.status(401).json({
            status: "Fail",
            message: "Erişim token'ı bulunamadı."
        });
        return;
    }

    try {
        const decoded = jwt.verify(token, config.jwt.secret) as JwtPayload;
        req.user = decoded;
        
        next();
    } catch (err) {
        res.status(403).json({
            status: "Fail",
            message: "Token geçersiz veya süresi dolmuş."
        });
    }
};
