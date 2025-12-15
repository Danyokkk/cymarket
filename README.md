# Cyprus Marketplace App

A professional marketplace for Cyprus with AI listing generation, real-time chat, and moderation.

## Tech Stack
- **Frontend**: Next.js 14, TailwindCSS, Shadcn/UI, React Query.
- **Backend**: Node.js, Express, TypeScript, Prisma (PostgreSQL), Socket.io.

## Prerequisites
- Node.js v18+
- PostgreSQL Database

## Getting Started

### 1. Database Setup
Ensure you have a PostgreSQL database running. Update `server/.env`:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/cyprus_market?schema=public"
JWT_SECRET="supersecret"
PORT=5000
CLIENT_URL="http://localhost:3000"
```

Then run migrations:
```bash
cd server
npm install
npx prisma db push
```

### 2. Start Backend
```bash
cd server
npm run dev
```
Server runs on `http://localhost:5000`.

### 3. Start Frontend
```bash
cd client
npm install
npm run dev
```
Client runs on `http://localhost:3000`.

## Features
- **User Auth**: Sign up, Login.
- **Listings**: Browse, Search, Filter by Category/Location.
- **Create Ad**: AI-assisted auto-fill from images.
- **Admin**: Moderation dashboard APIs (pending implementation of UI).
