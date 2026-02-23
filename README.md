# TODO LIST

A minimalist and user-friendly to-do list application (Todo App) that lets you quickly and easily manage adding, editing, and deleting tasks.

---

### PREVIEW

![Todo App Screenshot](server/src/public/doc.png)

---

### TECH STACK
- Node.js
- Express.js
- MySQL
- Sequelize ORM

---

### RUNNING THE PROJECT
To run the project:

1. Create a `.env` file in the server/ directory and add the following environment variables:

```
# DATABASE

DB_NAME=Your database name

DB_USERNAME=Your database username

DB_PASSWORD=Your database password

DB_HOST=Your database port


# JWT

JWT_SECRET=Your jwt secret key

JWT_REFRESH=Your jwt refresh key


# EMAIL

MAIL_NAME=Your email address

MAIL_PASSWORD=Your email application password

MAIL_FROM=Your email address
```

2. Then navigate into the `server` folder, install dependencies, and run the project.

```bash
cd server
npm install
npm run build
npm run start
```