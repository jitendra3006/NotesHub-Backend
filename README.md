# 📝 NotesHub Backend

A secure and scalable RESTful backend for the NotesHub application built with Node.js, Express.js, MongoDB, and JWT Authentication.

---

## 🚀 Features

- User Registration
- User Login
- JWT Authentication
- Password Hashing using bcrypt
- Protected Routes
- Notes CRUD Operations
- Owner-Based Authorization
- Pagination
- Input Validation
- Centralized Error Handling

---

## 🛠 Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT
- bcrypt
- dotenv
- Nodemon

---

## 📂 Project Structure

```
backend
│
├── src
│   ├── config
│   ├── constants
│   ├── controllers
│   ├── database
│   ├── middlewares
│   ├── models
│   ├── repositories
│   ├── routes
│   ├── services
│   ├── validators
│   ├── app.js
│   └── server.js
│
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

## ⚙️ Installation

```bash
git clone <repository-url>

cd backend

npm install

npm run dev
```

---

## 🔐 Authentication APIs

| Method | Endpoint |
|---------|----------|
| POST | /api/v1/auth/register |
| POST | /api/v1/auth/login |

---

## 📝 Notes APIs

| Method | Endpoint |
|---------|----------|
| POST | /api/v1/notes |
| GET | /api/v1/notes |
| GET | /api/v1/notes?page=1&limit=10 |
| GET | /api/v1/notes/:id |
| PATCH | /api/v1/notes/:id |
| DELETE | /api/v1/notes/:id |

---

## 📌 Current Progress

- ✅ Guide 2.1 - Backend Setup
- ✅ Guide 2.2 - Authentication
- ✅ Guide 2.3 - Notes CRUD
- ⏳ Guide 2.4 - Coming Soon

---

## 👨‍💻 Author

Jitendra Singh