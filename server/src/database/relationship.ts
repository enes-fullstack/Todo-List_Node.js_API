import { sequelize } from "../database/connection.js";

import User from "../models/user.js";
import Todo from "../models/todo.js";

// Todo - User ilişkisi (One to Many)
User.hasMany(Todo, { foreignKey: "userId" });
Todo.belongsTo(User, { foreignKey: "userId" });

export default sequelize;