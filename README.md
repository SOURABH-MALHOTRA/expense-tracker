# Expense Tracker (MERN)

A full-stack expense tracker with a React frontend and Express + MongoDB backend.

## Monorepo structure

- `Frontend/` – Vite + React UI
- `Backend/` – Express API deployed as a Vercel serverless function

## Features

- Add expenses with amount, category, description, and date
- Filter by category and sort by date
- View total and count of visible expenses
- Idempotent expense creation to avoid duplicate inserts

## Tech stack

- **Frontend:** React, Vite, Axios
- **Backend:** Node.js, Express, Mongoose, CORS
- **Database:** MongoDB Atlas
- **Deployment:** Vercel

## Local development

### 1) Backend

```bash
cd Backend
npm install
cp .env.example .env   # create if missing
npm run dev
```

Required backend environment variables:

- `MONGO_URI` – MongoDB connection string
- `CORS_ORIGIN` – comma-separated frontend origins (example: `http://localhost:5173,https://your-frontend.vercel.app`)
- `PORT` – optional for local dev (`5000` default)

### 2) Frontend

```bash
cd Frontend
npm install
npm run dev
```

Required frontend environment variables:

- `VITE_API_URL` – backend base URL (example: `http://localhost:5000` or your backend Vercel URL)

## Deployment notes (Vercel)

### Backend project settings

- Root Directory: `Backend`
- Build command: auto-detected
- Output: auto-detected
- Environment variables:
  - `MONGO_URI`
  - `CORS_ORIGIN` (must include your frontend Vercel URL)

### Frontend project settings

- Root Directory: `Frontend`
- Environment variables:
  - `VITE_API_URL` set to deployed backend URL (without trailing slash)

## API endpoints

- `GET /` – health check
- `GET /expenses` – fetch expenses (`category`, `sort` query params)
- `POST /expenses` – create expense

## Common production issues

- **Serverless Function crashed**: usually missing `MONGO_URI`, bad import path casing, or trying to call `app.listen` inside serverless runtime.
- **CORS errors**: set `CORS_ORIGIN` to your frontend domain(s).
- **Mongo timeout**: ensure Atlas IP access allows Vercel egress (for testing you can use `0.0.0.0/0`), and your DB user credentials are correct.
