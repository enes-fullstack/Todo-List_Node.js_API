import { Request, Response, NextFunction } from "express";

import logger from "../log/logger.js";

export const error = (err: any, req: Request, res: Response, next: NextFunction): void => {
    console.log(err);
    
    logger.error("Beklenmeyen bir hata oluştu.", { error: err.message });

    res.status(500).json({
        status: "Fail",
        message: "Beklenmeyen bir hata oluştu."
    });
}

export const notFound = (req: Request, res: Response): void => {
    res.status(404).json({
        status: "Fail",
        message: "Sayfa bulunamadı."
    });
}