# Shortlink & QR — Phase 1

## Prereqs

- Node.js 20+ (LTS recommended)
- PostgreSQL 14+ (local)

## Backend

cd backend
cp .env.example .env
npm i
npx prisma generate
npm run prisma:migrate
npm run dev

## Frontend

cd ../frontend
cp .env.example .env
npm i
npm run dev

Open: http://localhost:5173 — Home shows **Backend Health**.
