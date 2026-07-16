# 💳 FastoPay: Enterprise-Tier User & Product Administration Portal

An enterprise-tier, secure, high-performance full-stack application featuring:

- Dual-role authentication (SuperAdmin & User)
- JWT Access & Refresh Token authentication
- Automatic token refresh using Axios interceptors
- User CRUD Management
- Responsive Admin Dashboard
- MongoDB with Mongoose
- React + Redux Toolkit frontend

---

# 🏗️ System Architecture

FastoPay follows a decoupled client-server architecture.

- **Frontend:** React + Redux Toolkit
- **Backend:** Express.js + Node.js
- **Database:** MongoDB
- **Authentication:** JWT (Access + Refresh Token)

```text
┌────────────────────────┐             ┌────────────────────────┐
│   React Frontend       │             │ Express Backend        │
│                        │             │                        │
│ Access Token (Redux)   │────────────▶│ Verify JWT             │
│                        │             │                        │
│ Axios Interceptors     │◀────────────│ Return 401             │
│                        │             │                        │
│ Refresh Token Request  │────────────▶│ Validate Refresh Token │
│                        │             │ Generate New Access    │
└────────────────────────┘             └────────────────────────┘
```

---

# 🛠 Tech Stack

## Backend

- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt
- cookie-parser
- cors
- dotenv

---

## Frontend

- React 19
- TypeScript
- Vite
- Redux Toolkit
- React Router DOM
- Axios
- Formik
- Yup
- Bootstrap 5
- SCSS
- React Select
- TanStack Table
- Framer Motion

---

# 📁 Project Structure

```text
fastopay-workspace/

├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── types/
│   │   ├── app.ts
│   │   └── server.ts
│   ├── package.json
│   └── tsconfig.json
│
└── frontend/
    ├── src/
    │   ├── api/
    │   ├── components/
    │   ├── pages/
    │   ├── routes/
    │   ├── store/
    │   ├── styles/
    │   ├── App.tsx
    │   └── main.tsx
    ├── package.json
    └── vite.config.ts
```

---

# 🔐 Authentication

## Roles

- SuperAdmin
- User

During login:

1. Check SuperAdmin collection.
2. If not found, check User collection.
3. Generate Access & Refresh Tokens.

JWT Payload:

```ts
{
  id: string;
  role: "superadmin" | "user";
}
```

Only **SuperAdmin** can access the User CRUD APIs.

---

# 🔑 Authorization

Every protected request requires:

```http
Authorization: Bearer <access_token>
```

---

# 📡 API Endpoints

## Authentication

| Method | Endpoint            | Description               |
| ------ | ------------------- | ------------------------- |
| POST   | `/api/auth/login`   | Login user                |
| POST   | `/api/auth/refresh` | Generate new access token |
| POST   | `/api/auth/logout`  | Logout user               |

---

## User Management

| Method | Endpoint         | Description     |
| ------ | ---------------- | --------------- |
| GET    | `/api/users`     | Get all users   |
| GET    | `/api/users/:id` | Get single user |
| POST   | `/api/users`     | Create user     |
| PUT    | `/api/users/:id` | Update user     |
| DELETE | `/api/users/:id` | Delete user     |

Supports:

- Pagination
- Search
- JWT Protection

Example:

```
GET /api/users?page=1&limit=10&search=Rohit
```

---

# 👤 User Schema

```ts
{
  fullName: String,
  email: String,
  mobile: String,
  password: String,
  securePin: String,
  projects: [String],
  budget: [String],
  refreshToken: String
}
```

---

# 🚀 Local Development

## Backend

### Install

```bash
cd backend
npm install
```

### Configure `.env`

```env
PORT=5000

MONGODB_URI=mongodb://127.0.0.1:27017/fastopay

ACCESS_TOKEN_SECRET=your_access_secret
REFRESH_TOKEN_SECRET=your_refresh_secret

ACCESS_TOKEN_EXPIRES=15m
REFRESH_TOKEN_EXPIRES=7d

NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

### Seed SuperAdmin

```bash
npx tsx src/seedSuperAdmin.ts
```

Default Credentials

```
Email:
superadmin@fastopay.com

Password:
superadmin123
```

### Start Server

```bash
npm run dev
```

---

## Frontend

### Install

```bash
cd frontend
npm install
```

### Configure `.env`

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

### Run

```bash
npm run dev
```

---

# ✨ Features

- JWT Authentication
- Access & Refresh Tokens
- Refresh Token Rotation
- Protected Routes
- Axios Interceptors
- User CRUD
- Pagination
- Search
- Responsive Dashboard
- Redux Toolkit State Management
- Form Validation
- MongoDB Integration
- Clean Architecture
- TypeScript Support

---

# 📄 License

This project was created as part of a React Full-Stack Practical Assignment for evaluation purposes.
