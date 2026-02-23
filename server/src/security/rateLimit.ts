import rateLimit from "express-rate-limit";

export const emailLimiter = rateLimit({
    windowMs: 1000 * 60 * 60,
    max: 3,
    message: "Çok fazla istek yapıldı. Lütfen 1 saat sonra tekrar deneyin.",
    standardHeaders: true,
    legacyHeaders: false,
});

export const getLimiter = rateLimit({
    windowMs: 1000 * 60 * 10,
    max: 150,
    message: "Çok fazla istek yapıldı. Lütfen 10 dakika sonra tekrar deneyin.",
    standardHeaders: true,
    legacyHeaders: false,
});

export const postLimiter = rateLimit({
    windowMs: 1000 * 60 * 5,
    max: 50,
    message: "Çok fazla istek yapıldı. Lütfen 5 dakika sonra tekrar deneyin.",
    standardHeaders: true,
    legacyHeaders: false,
});