# Task Manager — Full-Stack Auth + Dashboard

A full-stack task management app with JWT authentication, built with React (Vite) + Bootstrap on the frontend and Node.js/Express + MongoDB on the backend.

## Tech Stack

**Frontend:** React (Vite), React Router v6, Axios, Bootstrap 5
**Backend:** Node.js, Express, MongoDB (Mongoose), JWT, bcrypt

## Folder Structure
project/
├── backend/
├── frontend/
├── postman_collection.json
├── API_DOCS.md
├── SCALING_NOTES.md
└── README.md

## Prerequisites

- Node.js v18+ installed
- MongoDB Atlas account (or local MongoDB instance)
- npm (comes with Node.js)

## Setup — Backend

```bash
cd project/backend
npm install
```

Create a `.env` file in `backend/` (copy from `.env.example`):

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret_string

Run the backend:

```bash
npm run dev
```

Backend runs on `http://localhost:5000`.

## Setup — Frontend

```bash
cd project/frontend
npm install
```

Create a `.env` file in `frontend/` (copy from `.env.example`):

VITE_API_URL=http://localhost:5000/api

Run the frontend:

```bash
npm run dev
```

Frontend runs on `http://localhost:5173`.

## Environment Variables Reference

| Variable | Location | Purpose |
|---|---|---|
| `PORT` | backend | Port the Express server listens on |
| `MONGO_URI` | backend | MongoDB connection string |
| `JWT_SECRET` | backend | Secret used to sign/verify JWTs |
| `VITE_API_URL` | frontend | Base URL the frontend uses for API calls |

## Usage

1. Start backend, then frontend (order matters — frontend calls backend on load).
2. Visit `http://localhost:5173` → redirects to `/login`.
3. Register a new account → lands on `/dashboard`.
4. Create, search, filter, edit, and delete tasks.
5. Edit your profile name from the dashboard.
6. Logout returns you to `/login`.

## API Documentation

See [API_DOCS.md](./API_DOCS.md).

## Postman Collection

Import [postman_collection.json](./postman_collection.json) into Postman. Set the collection variable `baseUrl` (defaults to `http://localhost:5000/api`) and `token` (paste the JWT from the login response) to test protected routes.

## Production Scaling Notes

See [SCALING_NOTES.md](./SCALING_NOTES.md).

