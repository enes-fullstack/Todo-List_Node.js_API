import { Sequelize } from "sequelize";

import config from "../config/config.js"

// Veri tabanı bilgieri
const sequelize = new Sequelize(config.mysql.name, config.mysql.username, config.mysql.password, {
    host: config.mysql.host,
    dialect: "mysql",
    logging: false
});

// Bağlantı kontrolu
const connection = async (): Promise<void> => {
    try{
        await sequelize.authenticate();
        console.log("Mysql bağlantısı kuruldu.");
    }catch(err){
        console.log("Mysql bağlantısı kurulamadı.");
        process.exit(1);
    };
};

export { sequelize, connection };