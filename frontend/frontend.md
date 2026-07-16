# FastoPay Frontend Overview

## Project Summary
This frontend is a React-based single-page application for the FastoPay product and admin experience.

It includes:
- A public marketing/landing website
- Super Admin authentication
- Protected admin dashboard routes
- User CRUD management
- Product listing and detail pages

## Tech Stack

### Core
- React 19
- TypeScript 6
- Vite 8

### State Management
- Redux Toolkit
- React Redux

### Routing
- React Router DOM 7

### API / Data Fetching
- Axios
- Shared `axiosClient` with auth token middleware

### Forms and Validation
- Formik
- Yup

### UI and Styling
- Bootstrap 5
- SCSS / Sass
- React Icons
- React Select

### Tables and Animation
- TanStack React Table
- Framer Motion

### Tooling
- ESLint
- Prettier
- Vite React plugin
- Babel React Compiler plugin

## What I Built

### Authentication
- Super Admin login page
- JWT access token stored in `localStorage`
- Refresh token handled through backend cookie
- Automatic refresh on `401` responses
- Logout flow that clears session state

### Route Protection
- Public routes for landing page and login
- Private routes for admin pages
- Auth-aware fallback redirect for unknown routes

### User Management
- Create user
- Get all users with pagination and search
- View single user
- Update user
- Delete user

### Product Module
- Product list page
- Product detail page
- API integration with remote product source

### Landing Page
- Hero section
- Feature sections
- Demo section
- Pricing section
- CTA and footer/header layout

## API Integration Notes

The app uses a shared Axios client in `src/api/axiosClient.ts`.

Important behavior:
- Adds `Authorization: Bearer <token>` automatically
- Sends cookies with requests using `withCredentials: true`
- On `401`, tries `/auth/refresh`
- If refresh succeeds, updates the access token and retries the original request
- If refresh fails, clears session data and redirects to `/`

## Auth Flow

1. User logs in using the Super Admin login endpoint
2. Backend returns an `accessToken`
3. Frontend stores the token in `localStorage`
4. Protected API calls use the token automatically
5. If a protected call returns `401`, the app refreshes the token
6. If refresh fails, the user is sent back to the public home page

## Project Structure

- `src/App.tsx` - app routing and route guards
- `src/main.tsx` - app bootstrap
- `src/api/` - shared Axios client and auth service
- `src/store/` - Redux store, hooks, and slices
- `src/pages/` - page-level screens
- `src/components/` - reusable UI components
- `src/styles/` - SCSS variables and global styling

## Important Files

- [src/api/axiosClient.ts](src/api/axiosClient.ts)
- [src/store/slices/authSlice.ts](src/store/slices/authSlice.ts)
- [src/store/slices/uiSlice.ts](src/store/slices/uiSlice.ts)
- [src/pages/Login.tsx](src/pages/Login.tsx)
- [src/pages/user/UserManagement.tsx](src/pages/user/UserManagement.tsx)
- [src/pages/user/services/userService.ts](src/pages/user/services/userService.ts)
- [src/components/AdminLayout.tsx](src/components/AdminLayout.tsx)
- [src/components/PrivateRoute.tsx](src/components/PrivateRoute.tsx)
- [src/components/PublicRoute.tsx](src/components/PublicRoute.tsx)

## Scripts

- `npm run dev` - start local development server
- `npm run build` - type-check and build for production
- `npm run lint` - run ESLint
- `npm run format` - format code with Prettier
- `npm run format:check` - check formatting

## How To Start The Project

1. Install dependencies:
   ```bash
   npm install
   ```
2. Set the API base URL if needed by creating a `.env` file:
   ```bash
   VITE_API_BASE_URL=http://localhost:5000/api
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the app in your browser at the Vite local URL shown in the terminal.

## Production Build

1. Create the production bundle:
   ```bash
   npm run build
   ```
2. Preview the production build locally:
   ```bash
   npm run preview
   ```

## Interview Talking Points

- Built a modular React + TypeScript SPA with a clean folder structure
- Used Redux Toolkit for global state, especially auth and UI state
- Implemented protected routes and auth-based redirects
- Designed a reusable Axios layer with token injection and refresh handling
- Connected admin CRUD screens to a real backend API
- Used Formik and Yup for reliable form handling and validation
- Used TanStack Table for table rendering and sorting
- Used Framer Motion and SCSS/Bootstrap for a polished UI

## Short Tech Stack Summary

React 19 + TypeScript + Vite + Redux Toolkit + React Router + Axios + Formik + Yup + Bootstrap + SCSS + TanStack Table + Framer Motion + React Select + React Icons
