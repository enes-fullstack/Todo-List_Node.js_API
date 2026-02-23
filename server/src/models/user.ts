import { DataTypes, Model, InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize";
import { sequelize } from "../database/connection.js";

class User extends Model<
    InferAttributes<User, { omit: "createdAt" | "updatedAt" }>, InferCreationAttributes<User, { omit: "createdAt" | "updatedAt" }>
> {
    declare id: CreationOptional<number>;
    declare username: string;
    declare password: string;
    declare email: string;
    declare resetToken: CreationOptional<string>;
    declare resetTokenExpiration: CreationOptional<Date>;
    declare role: CreationOptional<number>;
    declare refreshToken: CreationOptional<string>;
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
};

User.init({
    id: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true
    },
    username: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: {
            name: "username_unique",
            msg: "Bu kullanıcı adı kullanılıyor. (ORM)"
        },
        validate: {
            is: {
                args: /^(?=.{3,14}$)(?=.*[A-Za-zçÇğĞıİöÖşŞüÜ])[A-Za-zçÇğĞıİöÖşŞüÜ0-9]+$/,
                msg: "Yanlış kullanıcı adı formatı. (ORM)"
            }
        }
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: {
            name: "password_unique",
            msg: "Bu e-posta kullanılıyor. (ORM)"
        },
        validate: {
            is: {
                args: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
                msg: "Yanlış e-posta formatı. (ORM)"
            }
        }
    },
    resetToken: {
        type: DataTypes.STRING,
    },
    resetTokenExpiration: {
        type: DataTypes.DATE
    },
    role: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 2
    },
    refreshToken: {
        type: DataTypes.TEXT,
    }
}, {
    sequelize,
    tableName: "users",
    modelName: "User",
});

export default User;