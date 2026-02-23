import type { Request, Response, NextFunction } from "express";

// Sadece adminin erişebilieceği sayfaları normal kullanıcıların girmesini engelleyen middleware
export const adminMiddleware = (req: Request, res: Response, next: NextFunction): void => {
    if(req.user.role!=="Admin"){
        res.status(401).json({
            status: "Fail",
            message: "Buna yetkiniz yok."
        });
        return;
    }

    next();
};