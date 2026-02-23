import { Request, Response } from "express";

import User from "../models/user.js";
import Todo from "../models/todo.js";
import Log from "../models/log.js";
import { userUpdateValidate } from "../helpers/bodyValidate.js";

// logs
export const userLog_get = async (req: Request, res: Response): Promise<void> => {
    try {
        const id = Number(req.params.userId);

        if (!id || isNaN(id)) {
            res.status(400).json({
                status: "Fail",
                message: "Lütfen geçerli bir ID değeri giriniz."
            });
            return;
        }

        const logs = await Log.findAll({
            where: {
                meta: { userId : id }
            }
        });

        res.status(200).json({
            status: "OK",
            message: logs
        });

    } catch (err) {
        res.status(400).json({
            status: "Fail",
            message: "Kullanıcı kayıtları çekilirken hata oluştu."
        });
    };
};

export const log_get = async (req: Request, res: Response): Promise<void> => {
    const level = req.params.level;

    if (!level) {
        res.status(400).json({
            status: "Fail",
            message: "Lütfen geçerli bir level giriniz."
        });
        return;
    };

    try {
        const user = await Log.findAll({ where: { level } });

        res.status(200).json({
            status: "OK",
            message: user
        });
    } catch (err) {
        res.status(400).json({
            status: "Fail",
            message: "Kayıt çekilirken hata oluştu."
        });
    }
};

export const logs_get = async (req: Request, res: Response): Promise<void> => {
    try {
        const logs = await Log.findAll();

        res.status(200).json({
            status: "OK",
            message: logs
        });
    } catch (err) {
        res.status(400).json({
            status: "Fail",
            message: "Kayıtlar çekilirken hata oluştu."
        });
    }
};

// todos
export const todo_delete = async (req: Request, res: Response): Promise<void> => {
    // ID değeri alınır ve kontrol edilir
    const id: number = Number(req.params.id);

    if (isNaN(id) || id <= 0) {
        res.status(400).json({
            status: "Fail",
            message: "Lütfen geçerli bir ID giriniz."
        });

        return;
    }

    try {
        // Veri silinir
        const todoDelete = await Todo.destroy({ where: { id } });

        // Sonuca göre cevap verilir
        if (todoDelete == 0) {
            res.status(400).json({
                status: "Fail",
                message: "Bu ID'ye sahip veri bulunamadı."
            });
            return;
        }

        res.status(200).json({
            status: "OK",
            message: "Veri silindi."
        });
    } catch (err) {
        res.status(500).json({
            status: "Fail",
            message: "Veri silinemedi."
        });
    }
};

export const todos_get = async (req: Request, res: Response): Promise<void> => {
    try {
        // Admin olduğu için tüm verileri görebilir
        const todos = await Todo.findAll();

        res.status(200).json({
            status: "OK",
            message: todos
        });
    } catch (err) {
        res.status(500).json({
            status: "Fail",
            message: "Veriler çekilemedi."
        });
    }
};

// users
export const user_delete = async (req: Request, res: Response): Promise<void> => {
    // ID değeri alınır ve kontrol edilir (admin kullanıcısı silinemez)
    const id: number = Number(req.params.id);

    if (isNaN(id) || id <= 0) {
        res.status(400).json({
            status: "Fail",
            message: "Lütfen geçerli bir ID giriniz."
        });

        return;
    } else if (id === 1) {
        res.status(400).json({
            status: "Fail",
            message: "Bu ID'ye sahip kullanıcı bulunamadı."
        });

        return;
    }

    try {
        // Kullanıcı silinir
        const userDelete = await User.destroy({ where: { id } });

        if (userDelete == 0) {
            res.status(400).json({
                status: "Fail",
                message: "Bu ID'ye sahip kullanıcı bulunamadı."
            });
            return;
        }

        res.status(200).json({
            status: "OK",
            message: "Kullanıcı silindi."
        });

    } catch (err) {
        res.status(500).json({
            status: "Fail",
            message: "Veri silinemedi."
        });
    }
};

export const user_update = async (req: Request, res: Response): Promise<void> => {
    // ID değeri kontrol edilir
    const id: number = Number(req.params.id);

    if (isNaN(id) || id <= 0) {
        res.status(400).json({
            status: "Fail",
            message: "Lütfen geçerli bir ID giriniz."
        });

        return;
    };

    // Body verileri kontrol edilir
    const validate = userUpdateValidate(req.body);

    if (validate==="notVerified") {
        res.status(400).json({
            status: "Fail",
            message: "Lütfen kullanıcı adı ve rol giriniz. Örneğin: {username: 'jhon', email: 'jhonmark@gmail.com', role: 2}"
        });
        return;
    };

    const username: string = req.body.username;
    const role: number = req.body.role;
    const email: string = req.body.email;

    try {
        // Kullanıcı güncellenir
        const userUpdate = await User.update({
            username,
            email,
            role
        }, { where: { id } });

        if (userUpdate[0] == 0) {
            res.status(400).json({
                status: "Fail",
                message: "Bu ID'ye sahip kullanıcı bulunamadı."
            });
            return;
        };

        res.status(200).json({
            status: "OK",
            message: "Kullanıcı güncellendi."
        });
    } catch (err) {
        res.status(500).json({
            status: "Fail",
            message: "Veri güncellenemedi."
        });
    }
};

export const user_get = async (req: Request, res: Response): Promise<void> => {
    // ID değeri kontrol edilir
    const id: number = Number(req.params.id);

    if (isNaN(id) || id <= 0) {
        res.status(400).json({
            status: "Fail",
            message: "Lütfen geçerli bir ID giriniz."
        });

        return;
    }

    try {
        // İstenilen kullanıcıyı admine gösterir
        const user = await User.findOne({
            where: { id },
            attributes: { exclude: ["password"] }
        });

        if (!user) {
            res.status(400).json({
                status: "Fail",
                message: "Kullanıcı bulunamadı."
            });
            return;
        }

        res.status(200).json({
            status: "OK",
            message: user
        });
    } catch (err) {
        res.status(500).json({
            status: "Fail",
            message: "Veri çekilemedi."
        });
    }
};

export const users_get = async (req: Request, res: Response): Promise<void> => {
    try {
        // Tüm kullanıcıları admine gösterir
        const users = await User.findAll({
            attributes: { exclude: ["password"] }
        });

        res.status(200).json({
            status: "OK",
            message: users
        });
    } catch (err) {
        res.status(500).json({
            status: "Fail",
            message: "Veriler çekilemedi."
        });
    }
};
