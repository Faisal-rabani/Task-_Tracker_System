# Task Tracker — Full Stack Mobile App

A complete task management app built with **React Native (Expo)** + **Node.js/Express/MongoDB**.

## Project About

This project is a full-stack task manager designed for mobile users. It includes user authentication, secure task CRUD operations, and a polished mobile experience with real-time loading states and offline-friendly storage.

The backend uses Express and MongoDB for API and data persistence, while the frontend delivers a native-style React Native experience through Expo.

---

## Tech Stack

| Layer    | Technology                                      |
|----------|-------------------------------------------------|
| Frontend | React Native, Expo, TypeScript, TanStack Query  |
| Auth     | JWT (AsyncStorage), React Navigation            |
| HTTP     | Axios with request interceptors                 |
| Backend  | Node.js, Express.js                             |
| Database | MongoDB with Mongoose                           |
| Security | bcryptjs password hashing, JWT                  |

---

## Project Structure

```
task-tracker/
├── backend/
│   ├── src/
│   │   ├── config/        # MongoDB connection
│   │   ├── controllers/   # Route handlers (auth, tasks)
│   │   ├── middleware/    # JWT auth, input validation
│   │   ├── models/        # Mongoose schemas (User, Task)
│   │   ├── routes/        # Express routers
│   │   ├── utils/         # errorResponse, generateToken
│   │   └── server.js      # App entry point
│   ├── .env
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── api/           # Axios instance + API functions
    │   ├── components/    # Reusable UI components
    │   ├── context/       # Auth provider
    │   ├── hooks/         # useAuth, useTasks
    │   ├── navigation/    # AppNavigator
    │   ├── screens/       # Login, Signup, Home
    │   ├── types/         # TypeScript interfaces
    │   └── utils/         # theme, AsyncStorage helpers
    ├── App.tsx
    └── package.json
```

### Key files

- `backend/src/server.js` — Express app bootstrap and route mounting
- `backend/src/config/db.js` — MongoDB connection setup
- `backend/src/controllers/authController.js` — signup/login logic
- `backend/src/controllers/taskController.js` — task CRUD handlers
- `backend/src/middleware/auth.js` — JWT authentication middleware
- `backend/src/middleware/validate.js` — request validation middleware
- `backend/src/models/User.js` — user schema with password hashing
- `backend/src/models/Task.js` — task schema and relations
- `backend/src/routes/authRoutes.js` — auth API routes
- `backend/src/routes/taskRoutes.js` — task API routes
- `frontend/App.tsx` — app entry point and navigation wrapper
- `frontend/src/api/axiosInstance.ts` — API base URL with interceptors
- `frontend/src/api/auth.ts` — signup/login HTTP helpers
- `frontend/src/api/tasks.ts` — task API functions
- `frontend/src/context/AuthContext.tsx` — auth state provider
- `frontend/src/screens/HomeScreen.tsx` — main task board UI
- `frontend/src/screens/LoginScreen.tsx` — login form flow
- `frontend/src/screens/SignupScreen.tsx` — signup form flow
- `frontend/src/components/TaskCard.tsx` — task item display
- `frontend/src/components/AddTaskModal.tsx` — modal for adding tasks
- `frontend/src/utils/storage.ts` — AsyncStorage helpers for tokens

---

## Prerequisites

- Node.js ≥ 18
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/atlas))
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- Android emulator / iOS simulator / Expo Go app

---

## Backend Setup

### 1. Install dependencies

```bash
cd backend
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Edit `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/tasktracker
JWT_SECRET=change_this_to_a_long_random_string
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

> For MongoDB Atlas replace `MONGO_URI` with your connection string.

### 3. Start the backend

```bash
# Development (auto-restart on changes)
npm run dev

# Production
npm start
```

The API will be available at `http://localhost:5000`.

**Health check:** `GET http://localhost:5000/health`

---

## Frontend Setup

### 1. Install dependencies

```bash
cd frontend
npm install
```

### 2. Configure the API base URL

Open `frontend/src/api/axiosInstance.ts` and update `BASE_URL`:

| Environment          | URL                        |
|----------------------|----------------------------|
| Android emulator     | `http://10.0.2.2:5000`     |
| iOS simulator        | `http://localhost:5000`    |
| Physical device      | `http://<YOUR_LAN_IP>:5000`|

### 3. Start the app

```bash
cd frontend
npx expo start
```

Then press:
- `a` — open Android emulator
- `i` — open iOS simulator
- Scan the QR code with **Expo Go** on a physical device

---

## API Reference

### Auth

| Method | Endpoint       | Body                          | Auth |
|--------|----------------|-------------------------------|------|
| POST   | /auth/signup   | `{name, email, password}`     | No   |
| POST   | /auth/login    | `{email, password}`           | No   |

### Tasks

| Method | Endpoint       | Body                                      | Auth |
|--------|----------------|-------------------------------------------|------|
| GET    | /tasks         | —                                         | Yes  |
| POST   | /tasks         | `{title, description?}`                   | Yes  |
| PATCH  | /tasks/:id     | `{title?, description?, completed?}`      | Yes  |
| DELETE | /tasks/:id     | —                                         | Yes  |

All protected routes require: `Authorization: Bearer <token>`

---

## Demo Video

Watch the app in action:

<video controls width="640" height="360">
  <source src="./20260508-1420-59.8834001.mp4" type="video/mp4">
  Your browser does not support the video tag. You can still download it here:
</video>

[Download demo video](./20260508-1420-59.8834001.mp4)

---

## Features

- **Auth:** Signup, login, JWT persisted in AsyncStorage, auto-login on relaunch
- **Tasks:** Create, list (newest first), toggle complete, delete
- **UX:** Pull-to-refresh, empty state, error state, loading indicators, progress bar
- **Validation:** Client-side + server-side input validation
- **Security:** Passwords hashed with bcryptjs (salt rounds: 12), JWT expiry

---

## Environment Variables

```env
# backend/.env
PORT=5000
MONGO_URI=mongodb://localhost:27017/tasktracker
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

---

## Package Installation Commands

### Backend
```bash
cd backend
npm install bcryptjs cors dotenv express express-validator jsonwebtoken mongoose
npm install --save-dev nodemon
```

### Frontend
```bash
cd frontend
npx create-expo-app . --template blank-typescript
npm install @react-native-async-storage/async-storage \
  @react-navigation/native @react-navigation/native-stack \
  @tanstack/react-query axios \
  react-native-safe-area-context react-native-screens
```
