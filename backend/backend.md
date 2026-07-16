# FastoPay Backend

## Project Overview
FastoPay Backend is an Express + MongoDB API for an enterprise-style user management system.

The backend is designed around:
- SuperAdmin authentication
- JWT access and refresh tokens
- MongoDB-based persistence
- CRUD operations for user records
- Validation and role-based access control

## Tech Stack

### Core
- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose

### Authentication and Security
- JSON Web Token (`jsonwebtoken`)
- Password hashing with `bcrypt`
- HTTP-only cookies with `cookie-parser`
- CORS support with credentials enabled

### Development Tools
- `dotenv` for environment variables
- `tsx` for running TypeScript directly in development
- `nodemon`
- TypeScript compiler (`tsc`)

## Project Architecture

The codebase follows a simple layered backend structure:

- `src/routes` - API route definitions
- `src/controllers` - request/response handlers
- `src/services` - business logic
- `src/models` - MongoDB/Mongoose schemas
- `src/middleware` - auth and validation middleware
- `src/utils` - helper utilities
- `src/config` - database connection setup

This separation keeps the code maintainable and easy to explain in interviews.

## Main Features

- SuperAdmin login
- Refresh token stored in the `SuperAdmin` model
- Access token generation for protected routes
- Logout by clearing refresh cookie
- User CRUD operations handled by SuperAdmin only
- Search and pagination for user listing
- Validation for create and update requests
- Password and secure PIN hashing before save

## Authentication Flow

### Login
1. SuperAdmin sends email and password.
2. Backend checks the `SuperAdmin` collection.
3. Password is verified using `bcrypt.compare`.
4. Access token and refresh token are generated using JWT.
5. Refresh token is hashed and stored in the `SuperAdmin` document.
6. Refresh token is also sent to the client as an HTTP-only cookie.

### Refresh Token
1. Client sends the refresh cookie to `/api/auth/refresh`.
2. Backend verifies the cookie token with JWT.
3. Backend finds the matching `SuperAdmin` record by ID.
4. Stored hashed refresh token is compared with the cookie token.
5. A new access token is returned.

### Logout
- The refresh cookie is cleared from the browser.

## Database Design

### SuperAdmin Model
Stores:
- `fullName`
- `email`
- `password`
- `refreshToken`
- timestamps

### User Model
Stores:
- `fullName`
- `email`
- `mobile`
- `password`
- `securePin`
- `projects`
- `budget`
- timestamps

## API Routes

### Auth Routes
- `POST /api/auth/login`
- `POST /api/auth/refresh`
- `POST /api/auth/logout`

### User Routes
All user routes are protected by JWT and SuperAdmin access control.

- `POST /api/users` - create user
- `GET /api/users` - list users with pagination and search
- `GET /api/users/:id` - get one user
- `PUT /api/users/:id` - update user
- `DELETE /api/users/:id` - delete user

## Validation Rules

### Create User
- `fullName` is required
- `email` is required
- `mobile` is required
- `password` is required
- `securePin` is required
- email must be unique

### Update User
- `fullName` is required
- `email` is required
- `mobile` is required
- `password` is optional
- `securePin` is optional
- email must still be unique, excluding the current user

## Database Connection

MongoDB connection is handled in:

- `src/config/db.ts`

The app uses:
- `MONGODB_URI` from `.env`
- fallback local URI: `mongodb://127.0.0.1:27017/fastopay`

The server starts only after the database connection is successful.

## How To Run The Project

### 1. Install dependencies
```bash
npm install
```

### 2. Create `.env`
Add the following values:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/fastopay
ACCESS_TOKEN_SECRET=your_access_secret
REFRESH_TOKEN_SECRET=your_refresh_secret
ACCESS_TOKEN_EXPIRES=15m
REFRESH_TOKEN_EXPIRES=7d
NODE_ENV=development
```

### 3. Seed the SuperAdmin
```bash
npx tsx src/seedSuperAdmin.ts
```

Seeded login credentials:
- Email: `superadmin@fastopay.com`
- Password: `superadmin123`

### 4. Start development server
```bash
npm run dev
```

### 5. Build for production
```bash
npm run build
```

### 6. Start production server
```bash
npm start
```

## Important Implementation Details

- Access and refresh tokens are signed with different secrets.
- Refresh token is stored hashed in the database for better security.
- The backend uses HTTP-only cookies to reduce token exposure in the browser.
- `verifyJWT` middleware protects private routes.
- `requireSuperAdmin` middleware restricts sensitive actions to SuperAdmin only.
- `cors({ origin: true, credentials: true })` is enabled so cookies can be sent from the frontend.


