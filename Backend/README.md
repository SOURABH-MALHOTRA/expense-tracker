# Backend API

Express + MongoDB API for the Expense Tracker.

## Run locally

```bash
npm install
npm run dev
```

## Environment variables

- `MONGO_URI` (required)
- `CORS_ORIGIN` (recommended, comma-separated list)
- `PORT` (optional, local only)

## Routes

- `GET /` health
- `GET /expenses`
- `POST /expenses`

## Vercel

`vercel.json` is configured to route all requests to `index.js` using `@vercel/node`.
