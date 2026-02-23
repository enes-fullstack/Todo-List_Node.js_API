import { NextFunction, Request, Response } from "express";

import Todo from "../models/todo.js";

import { todoValidate } from "../helpers/bodyValidate.js";
import logger from "../log/logger.js";

export const todo_update = async (req: Request, res: Response): Promise<void> => {
    const id = Number(req.params.id);
    const userJson = req.user;

    // Validation
    if (isNaN(id) || id <= 0) res.status(400).json({ status: "Fail", message: "The ID must be a number." });

    const validate = todoValidate(req.body);
    if (validate === "notVerified") {
        res.status(400).json({
            status: "Fail",
            message: "Lütfen bilgileri eksiksiz bir şekilde girin. Örneğin: {mission: 'Yürüyüş Yapmak', date: '2026-03-02'}"
        });
        return;
    };

    // Body verileri alınır
    const mission: string = req.body.mission;
    const date: Date = req.body.date;

    try {
        // Güncelleme işlemi yapılır
        const todoUpdate = await Todo.update({ mission: mission, date: date }, { where: { id, userId: userJson.id } });

        // todoUpdate değeri 0 olursa veri yok demektir
        if (todoUpdate[0] === 0) {
            res.status(400).json({
                status: "Fail",
                message: "Bu ID'ye sahip veri bulunamadı."
            });
            return;
        }

        res.status(200).json({
            status: "OK",
            message: "Veri güncellendi."
        });


    } catch (err) {
        logger.error("Todo güncellenemedi.", {
            error: err.message,
            username: req.user.username
        });
        res.status(500).json({
            status: "Fail",
            message: "Veri güncellenemedi."
        });
        return;
    };
};

export const todo_delete = async (req: Request, res: Response): Promise<void> => {
    const userJson = req.user;

    // Params objesinden gelen ID değeri kontrol edilir
    const id: number = Number(req.params.id);
    if (isNaN(id) || id <= 0) {
        res.status(400).json({
            status: "Fail",
            message: "Geçersiz ID formatı."
        });
        return;
    }

    try {
        // Silme işlemi yapılır
        const todoDelete = await Todo.destroy({ where: { id: id, userId: userJson.id } });

        // todoDelete == 0 gelirse veri yok demektir
        if (todoDelete == 0) {
            res.status(400).json({
                status: "Fail",
                message: {
                    text: "Veri bulunamadı.",
                }
            });
            return;
        };

        res.status(200).json({
            status: "OK",
            message: {
                text: "Veri silindi.",
            }
        });
    } catch (err) {
        logger.error("Todo silinemedi.", {
            error: err.message,
            username: req.user.username
        });
        res.status(500).json({
            status: "Fail",
            message: {
                text: "Veri silinemedi.",
            }
        });
    };

};

export const todo_create = async (req: Request, res: Response): Promise<void> => {
    const userJson = req.user;

    // Body verileri kontrol edilir
    const validate = todoValidate(req.body);
    if (validate) {
        res.status(400).json({
            status: "Fail",
            message: "Lütfen bilgileri eksiksiz bir şekilde girin. Örneğin: {mission: 'Yürüyüş Yapmak', date: '2026-03-02'}"
        });
        return;
    }

    // Body verileri alınır
    const mission: string = req.body.mission;
    const date: Date = req.body.date;

    try {
        // Veri eklenir
        const todo = await Todo.create({
            mission: mission,
            date: new Date(date),
            userId: userJson.id
        });

        res.status(200).json({
            status: "OK",
            message: "Veri kaydedildi.",
            data: {
                mission: todo.mission,
                date: todo.date
            }
        });
    } catch (err) {
        logger.error("Todo eklenemedi.", {
            error: err.message,
            username: req.user.username
        });
        res.status(500).json({
            status: "Fail",
            message: "Veriler kaydedilirken hata oluştu."
        });
    };
};

export const todos_get = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        // O anki kullanıcıya ait verileri getirir
        const userJson = req.user

        const todos = await Todo.findAll({
            where: { userId: userJson.id }
        });

        res.status(200).json({
            status: "OK",
            message: {
                todos
            }
        });
    } catch (err) {
        logger.error("Todo eklenemedi.", {
            error: err.message,
            username: req.user.username
        });
        res.status(500).json({
            status: "Fail",
            message: "Veriler çekilemedi."
        });
    }
};

export const home_get = (req: Request, res: Response) => {
    res.status(200).json({ status: "OK", message: "Todo Uygulamasına Hoşgeldiniz." });
};
