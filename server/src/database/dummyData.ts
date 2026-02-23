import bcrypt from "bcryptjs";

import Todo from "../models/todo.js";
import User from "../models/user.js";

// Örnek veriler
const data = async (): Promise<void> => {
    try {
        await User.bulkCreate([
            { username: "admin", password: bcrypt.hashSync("admin123",10), email: "enes118022@gmail.com", role: 1 },
            { username: "user", password: bcrypt.hashSync("user123",10), email: "kodlamavakti1@gmail.com" }

        ]);

        await Todo.bulkCreate([
            { mission: "Spora başlamak.", date: new Date("2026-04-15"), userId: 1 },
            { mission: "Gitar öğrenmeye başlamak.", date: new Date("2026-07-21"), userId: 1 },
            { mission: "Sefiller kitabını bitirmek.", date: new Date("2026-07-30"), userId: 2 },
            { mission: "Yatırım yapmak.", date: new Date("2026-02-23"), userId: 2 }
        ]);
    } catch (err) {
        console.log("Dummy data eklenemedi. ", err);
    };
};

export default data;
