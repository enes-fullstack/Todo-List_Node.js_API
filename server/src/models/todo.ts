import { DataTypes, Model, InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize";
import { sequelize } from "../database/connection.js";

class Todo extends Model<
InferAttributes<Todo, { omit: "createdAt" | "updatedAt" }>, InferCreationAttributes<Todo, { omit: "createdAt" | "updatedAt" }>
> {
    declare id: CreationOptional<number>;
    declare mission: string;
    declare date: Date;
    declare userId: number;
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
};

Todo.init({
    id: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true
    },
    mission: {
        type: DataTypes.STRING,
        allowNull: false
    },
    date: {
        type: DataTypes.DATE,
        allowNull: false
    },
    userId: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false
    }
},{
    sequelize,
    tableName: "todos",
    modelName: "Todo",
});

export default Todo;