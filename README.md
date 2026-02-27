### 🛠️ Tech Stack

- Node.js
- Express.js
- Mongoose
- MongoDB
- RESTful API

---

### 🎯 What This Project Demonstrates

- Feature-based modular backend architecture
- Proper async handling
- Repository & service layer separation
- Clean error propagation pattern

## ⚙️ How to Run the Project

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/farlanfadillah/mongodb_app
cd mongodb_app
```

---

### :two: Install Dependencies

```bash
npm install
```

---

### :three: Setup Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
DB_STRING=mongodb://localhost:27017/db_name
JWT_KEY=your_secret_key
```

### :four: Start the Server

```bash
npm start
```

---

### :five: API Testing

You can test the API using:

- Postman
- Insomnia
- Thunder Client (VS Code extension)

Default base URL:

```
http://localhost:3000
```

---

## 🗂️ Project Structure (Feature-Based)

```
/src
    /middlewares
    /modules
        /orders
        /products
        /users
    /utils
```

# 🌐 How to Use the REST API

## 📌 Base URL

```bash
http://localhost:3000/api/v1****
```

---

## 🔐 1. Authentication

Before accessing protected routes, you need to authenticate.

### Register

**POST** `/auth/register`

```json
{
  "_id": "admin",
  "password": "password123",
  "first_name": "your first name",
  "last_name": "your last name (optional)",
  "email": "your email address (optional)"
}
```

---

### Login

**POST** `/auth/login`

```json
{
  "_id": "admin",
  "password": "password123"
}
```

Response:

```json
{
  "success": true,
  "token": "your_jwt_token_here"
}
```

---

## 🔑 Using Protected Routes

For endpoints that require authentication, include the JWT token in the header:

```
Authorization: Bearer your_jwt_token_here
```

---
