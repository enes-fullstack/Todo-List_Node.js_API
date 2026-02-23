// IMPORT LIBRARY
import nodemailer from "nodemailer";

// IMPORT FILE
import config from "../config/config.js";

const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    secureConnection: false,
    port: 587,
    tls:{
        ciphers: "SSLv3"
    },
    auth: {
        user: config.email.mail,
        pass: config.email.password
    }
});

export default transporter;