import { Request, Response } from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const documentation = (req: Request, res: Response): void => {
    res.sendFile(path.join(__dirname, "../public/documentation.html"));
};
