# User & Address Management API

A simple **learning project** built with **TypeScript, Node.js, and MySQL** that demonstrates how to perform **CRUD operations**, implement **pagination**, and use **SQL joins** between related tables (`users` and `addresses`).

This project was created as part of my SQL/MySQL learning journey and showcases professional folder structure and route handling in a TypeScript backend.

---

## 🛠 Tech Stack
- **TypeScript**
- **Node.js (Express.js)**
- **MySQL**
- **Nodemon / ts-node-dev** for development

---

## ✨ Features
- Create, Read, Update, Delete (CRUD) operations for **Users** and **Addresses**  
- Pagination support in `Get All Users` API  
- SQL **JOIN** queries to fetch users with their addresses  
- Professional project structure with clean route separation  

---

## 📂 Project Structure
```bash
src/
 ┣ controllers/     # Business logic for users & addresses
 ┣ routes/          # API routes (modular, not populated in server.ts directly)
 ┣ models/          # Database queries & interfaces
 ┣ config/          # DB connection setup
 ┣ index.ts        # Entry point


---

## 🔗 API Routes

### 👤 Users
| Method | Route            | Description                   |
|--------|------------------|-------------------------------|
| POST   | `/api/users`     | Create a new user             |
| GET    | `/api/users`     | Get all users (with pagination) |
| GET    | `/api/users/:id` | Get a single user by ID       |
| PUT    | `/api/users/:id` | Update user details           |
| DELETE | `/api/users/:id` | Delete a user                 |

### 🏠 Addresses
| Method | Route                 | Description                  |
|--------|-----------------------|------------------------------|
| POST   | `/api/addresses`      | Add a new address for a user |
| GET    | `/api/addresses`      | Get all addresses            |
| GET    | `/api/addresses/:id`  | Get an address by ID         |
| PUT    | `/api/addresses/:id`  | Update an address            |
| DELETE | `/api/addresses/:id`  | Delete an address            |

---

## 🗄 Database Schema

### `users` Table
```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  gender ENUM('male', 'female', 'other'),
  salary DECIMAL(10,2),
  date_of_birth DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

### `addresses` Table
CREATE TABLE addresses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  street VARCHAR(255),
  city VARCHAR(100),
  state VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```
---
###
> **Note:**  
> In this project, addresses are linked to users using `user_id` in the route params.  
> This was done for learning purposes.  
> In a real production application, we would typically pass this via the request body  
> or handle it securely using authentication tokens.
