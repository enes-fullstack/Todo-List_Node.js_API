// Type Config
interface Config {
    mysql: {
        name: string;
        username: string;
        password: string;
        host: string;
    },
    jwt: {
        secret: string,
        refreshToken: string
    },
    email: {
        mail: string,
        password: string,
        from: string
    }
};

// .env dosyasındaki veriler config objesine kaydedilir
const config: Config = {
    mysql: {
        name: process.env.DB_NAME,
        username: process.env.DB_USERNAME,
        password: process.env.DB_PASSWORD,
        host: process.env.DB_HOST,
    },
    jwt: {
        secret: process.env.JWT_SECRET,
        refreshToken: process.env.JWT_REFRESH
    },
    email: {
        mail: process.env.MAIL_NAME,
        password: process.env.MAIL_PASSWORD,
        from: process.env.MAIL_FROM
    }
};

export default config;