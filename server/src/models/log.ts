import {
    DataTypes,
    Model,
    InferAttributes,
    InferCreationAttributes,
    CreationOptional
} from "sequelize";
import { sequelize } from "../database/connection.js";

class Log extends Model<
    InferAttributes<Log>,
    InferCreationAttributes<Log>
> {
    declare id: CreationOptional<number>;
    declare message: string;
    declare level: string;
    declare meta: CreationOptional<object>;
    declare timestamp: CreationOptional<Date>;
}

Log.init(
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        message: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        level: {
            type: DataTypes.STRING,
            allowNull: false
        },
        meta: {
            type: DataTypes.JSON
        },
        timestamp: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        }
    },
    {
        sequelize,
        tableName: "logs",
        modelName: "Log",
        timestamps: false
    }
);

export default Log;