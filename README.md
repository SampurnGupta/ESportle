# ESportle

An esports website built with Express, EJS, and MongoDB.

## Requirements

- Node.js 18+
- npm
- MongoDB (local install) or Docker

## Quick Start (Local)

1. Install dependencies:
	- `npm install`
2. Configure environment variables:
	- Copy `.env.example` to `.env`
	- Set `MONGO_URI` if needed
3. Run the app:
	- Development: `npm run dev`
	- Production: `npm start`

Default URL: `http://localhost:3000`

## Quick Start (Docker)

- Run full stack (API + MongoDB):
  - `docker compose up --build`

## Environment Variables

- `PORT` (default: `3000`)
- `MONGO_URI` (default: `mongodb://localhost:27017/ESportle`)
