# Backend Basic

A small Node.js + Express backend connected to PostgreSQL.

## Tech Stack
- Node.js
- Express
- PostgreSQL
- `pg`

## Setup
1. Install Node.js 20.6 or newer.
2. Install dependencies: `npm install`.
3. Copy `.env.example` to `.env`.
4. Fill in your local PostgreSQL connection values in `.env`.
5. Start the server: `npm start`.

## Endpoints
- `GET /` — health message
- `GET /api/hello` — sample JSON response
- `GET /api/db-test` — tests the PostgreSQL connection

Never commit `.env`. Use your own local database credentials.
