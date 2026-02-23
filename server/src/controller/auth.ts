import type { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { Op } from "sequelize";
import crypto from "crypto";

import { loginValidate, signupValidate, refreshValidate, resetPassValidate } from "../helpers/bodyValidate.js";
import config from "../config/config.js";
import emailService from "../helpers/sendMail.js";
import logger from "../log/logger.js";
import User from "../models/user.js";

type UserBody = {
    username: string;
    password: string;
    email: string;
};

const usernameRegex = /^(?=.{3,14}$)(?=.*[A-Za-zçÇğĞıİöÖşŞüÜ])[A-Za-zçÇğĞıİöÖşŞüÜ0-9]+$/;
const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

export const login_post = async (req: Request<{}, {}, UserBody>, res: Response): Promise<void> => {
    // Body verileri kontrol edilir
    const validate = loginValidate(req.body);

    if (validate) {
        res.status(400).json({
            status: "Fail",
            message: "Lütfen kullanıcı adı ve şifre giriniz. Örneğin: {username: 'jhon', password: 'jhon123'}"
        });
        return;
    };

    const username = req.body.username;
    const password = req.body.password;

    // Kullanıcı adının veya emailin belirtilen formata uygun olup olmadığı kontrol edilir
    if (!usernameRegex.test(username)) {
        res.status(400).json({
            status: "Fail",
            message: "Yanlış kullanıcı adı veya şifre."
        });
        return;
    }

    try {
        // Kullanıcı veri tabanından kontrol edilir
        const user = await User.findOne({
            where: { username }
        });

        if (!user) {
            res.status(401).json({
                status: "Fail",
                message: "Yanlış kullanıcı adı veya şifre."
            });
            return;
        }

        // Şifre compare edilir
        const passwordCheck = await bcrypt.compare(password, user.password);

        if (!passwordCheck) {
            res.status(401).json({
                status: "Fail",
                message: "Yanlış kullanıcı adı veya şifre."
            });
            return;
        }

        // Bu aşamaya gelinmişse bilgiler doğrudu demektir. jwt verileri kaydedilir
        const accessToken = jwt.sign(
            { id: user.id, username: user.username, email: user.email, role: user.role === 1 ? "Admin" : "User" },
            config.jwt.secret,
            { expiresIn: "15m" }
        );

        const refreshToken = jwt.sign(
            { id: user.id, username: user.username, email: user.email, createdAt: user.createdAt },
            config.jwt.refreshToken,
            { expiresIn: "7d" }
        );

        // Refresh token eklenir
        await User.update(
            { refreshToken },
            { where: { id: user.id } }
        );

        res.status(200).json({
            status: "OK",
            message: "Giriş başarılı.",
            accessToken,
            refreshToken
        });

    } catch (err) {
        logger.error("Kullanıcı giriş yaparken hata oluştu.", {
            error: err.message
        });
        res.status(500).json({
            status: "Fail",
            message: "Kullanıcı kontrol edilemedi."
        });
    }
};

export const signup_post = async (req: Request<{}, {}, UserBody>, res: Response): Promise<void> => {
    // Body verileri kontrol edilir
    const validate = signupValidate(req.body);

    if (validate) {
        res.status(400).json({
            status: "Fail",
            message: "Lütfen kullanıcı adı, e-posta veya şifre giriniz. Örneğin: {username: 'jhon', password: 'jhon123', email:'jhonmark@gmail.com'}"
        });
        return;
    };

    const username = req.body.username;
    const password = req.body.password;
    const email = req.body.email;

    // Kullanıcı adı ve email formatı kontrol edilir
    if (!usernameRegex.test(username)) {
        res.status(400).json({
            status: "Fail",
            message: "Kullanıcı adı harf veya rakam içermelidir ve 3-14 karakter uzunluğunda olmalıdır."
        });
        return;
    } else if (!emailRegex.test(email)) {
        res.status(400).json({
            status: "Fail",
            message: "Yanlış e-posta formatı."
        });
        return;
    };

    try {
        // Bu kullanıcı adı veya email kullanılıyorsa uyarı verir
        const existingUser = await User.findOne({
            where: {
                [Op.or]: [{ username }, { email }]
            },
            attributes: ["username"]
        });

        if (existingUser) {
            if (existingUser.username == username) {
                res.status(400).json({
                    status: "Fail",
                    message: "Bu kullanıcı adı kullanılıyor."
                });
                return;
            } else {
                res.status(400).json({
                    status: "Fail",
                    message: "Bu e-posta kullanılıyor."
                });
                return;
            }
        }

        // Şifre hashlenir
        const hashPassword = await bcrypt.hash(password, 10);

        // Kullanıcı oluşturulur
        await User.create({
            username,
            email,
            password: hashPassword
        });

        res.status(200).json({
            status: "OK",
            message: "Kayıt başarılı."
        });

    } catch (err) {
        logger.error("Kullanıcı kayıt olurken hata oluştu.", {
            error: err.message
        });
        res.status(500).json({
            status: "Fail",
            message: "Kayıt sırasında bir hata oluştu."
        });
    }
};

export const refresh_post = async (req: Request, res: Response): Promise<void> => {
    // Body verileri kontrol edilir
    const validate = refreshValidate(req.body);

    if (validate) {
        res.status(400).json({
            status: "Fail",
            message: "Lütfen refresh token giriniz. Örneğin: {refreshToken:'greQDC484G8dnflp...'}"
        });
        return;
    };

    try {
        // Token'a sahip kullanıcı bulunur
        const user = await User.findOne({
            where: { refreshToken: req.body.refreshToken }
        });

        if (!user) {
            res.status(403).json({
                status: "Fail",
                message: "Bu token geçersiz veya süresi dolmuş."
            });
            return;
        }

        // Token decode edilir
        jwt.verify(req.body.refreshToken, config.jwt.refreshToken, (err: any, decoded: any) => {
            if (err) {
                res.status(403).json({
                    status: "Fail",
                    message: "Oturumun süresi doldu. Lütfen tekrar giriş yapın."
                });
                return;
            }

            // Yeni accessToken oluşturulur
            const accessToken = jwt.sign(
                { id: user.id, username: user.username, email: user.email, role: user.role === 1 ? "Admin" : "User" },
                config.jwt.secret,
                { expiresIn: "15m" }
            );

            // Loglama
            logger.info("Kullanıcı token yeniledi.", {
                username: user.username
            });

            res.status(200).json({
                status: "OK",
                accessToken
            });
        });

    } catch (err) {
        logger.error("Kullanıcı token yenilerken hata oluştu.", {
            error: err.message
        });
        res.status(500).json({
            status: "Fail",
            message: "Token yenilenirken hata oluştu."
        });
    }
};

export const resetPassword_post = async (req: Request, res: Response): Promise<void> => {
    // Body verileri kontrol edilir
    const validate = resetPassValidate(req.body);
    if (validate) {
        res.status(400).json({
            status: "Fail",
            message: "Lütfen e-posta giriniz. Örneğin: {email: 'jhonmark@gmail.com'}"
        });
        return;
    };

    // Email adresine ait kullanıcı kontrol ediliyor
    const email: string = req.body.email;
    try {
        const user = await User.findOne({
            where: { email },
            attributes: { exclude: ["password"] }
        });

        if (!user) {
            res.status(400).json({
                status: "Fail",
                message: "Bu e-postaya ait kullanıcı bulunamadı."
            });
            return;
        };

        // Token oluşur
        const token = crypto.randomBytes(32).toString("hex");
        user.resetToken = token;
        user.resetTokenExpiration = new Date(Date.now() + (1000 * 60 * 5));

        await user.save();

        // Mail gönderme servisi
        await emailService.sendMail({
            from: "nexusmarketcontact@gmail.com",
            to: email,
            subject: "Şifreni yenile.",
            html: `<h3>Şifre Yenileme Bağlantınız</h3><br><a href="http://127.0.0.1:3000/reset-password/${token}">Şifrenizi yenilemek için tıklayın.</a>`,
        });

        logger.info("Şifre yenileme bağlantısı gönderildi.", {
            username: user.username,
            email: user.email
        });

        res.status(200).json({
            status: "OK",
            message: "Şifre yenileme bağlantısı e-posta adresinize gönderildi. Spam klasörünü kontrol etmeyi unutmayın."
        });

    } catch (err) {
        logger.error("Şifre yenileme bağlantısı gönderilemedi.", {
            email,
            error: err.message
        });
        res.status(500).json({
            status: "Fail",
            message: "Bir hata oluştu. Lütfen tekrar deneyiniz."
        });
        return;
    }
};

export const newPassword_post = async (req: Request, res: Response): Promise<void> => {
    const resetToken = req.params.token;
    const body = req.body;

    // Body verileri kontrol edilir
    if (body === undefined || body.password === undefined) {
        res.status(400).json({
            status: "Fail",
            message: "Lütfen yeni şifrenizi giriniz. Örneğin: {password: 'jhon321'}"
        });
        return;
    };

    try {
        // Token'a ait kullanıcı veri tabanından çekilir
        const user = await User.findOne({
            where: { resetToken },
            attributes: ["id", "resetToken", "resetTokenExpiration", "password", "refreshToken"]
        });

        if (!user) {
            res.status(400).json({
                status: "Fail",
                message: "Bu sayfa geçersiz veya süresi doldu."
            });
            return;
        };

        // Token geçerliliği kontrol edilir
        if (!user.resetTokenExpiration || user.resetTokenExpiration < new Date()) {
            res.status(400).json({
                status: "Fail",
                message: "Bu sayfa geçersiz veya süresi doldu."
            });
            return;
        };

        // Yeni veriler kaydedilir
        user.password = await bcrypt.hash(req.body.password, 10);
        user.resetToken = null;
        user.resetTokenExpiration = null;
        user.refreshToken == null;

        await user.save();

        // Loglama
        logger.info("Kullanıcı şifresini güncelledi.", {
            userId: user.id
        });

        res.status(200).json({
            status: "OK",
            message: "Şifreniz güncellendi. Giriş yapabilirsiniz."
        });


    } catch (err) {
        logger.error("Kullanıcı şifresini güncelleyemedi.", {
            error: err.message
        });
        res.status(500).json({
            status: "Fail",
            message: "Şifre oluşturulurken hata oluştu."
        });
        return;
    }
};

export const logout_post = async (req: Request, res: Response): Promise<void> => {
    // Body verileri kontrol edilir
    const validate = refreshValidate(req.body);

    if (validate) {
        res.status(400).json({
            status: "Fail",
            message: "Lütfen refresh token giriniz. Örneğin: {refreshToken:'greQDC484G8dnflp...'}"
        });
        return;
    };

    try {
        // DB'den refresh token'ı sil
        const udpate = await User.update(
            { refreshToken: null },
            { where: { refreshToken: req.body.refreshToken } }
        );

        // update verisi 0 gelirse o token'a ait kullanıcı yok demektir
        if (udpate[0] === 0) {
            res.status(400).json({
                status: "Fail",
                message: "Bu token'a ait kullanıcı bulunamadı."
            });
            return;
        }

        res.status(200).json({
            status: "OK",
            message: "Çıkış başarılı."
        });

    } catch (err) {
        logger.error("Kullanıcı çıkış yaparken hata oluştu.", {
            error: err.message
        });
        res.status(500).json({
            status: "Fail",
            message: "Çıkış yapılırken hata oluştu."
        });
    }
};
