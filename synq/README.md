# Synq

Synq is a real-time chat backend starter monorepo with:

- WebSocket messaging via Socket.IO
- Multi-room event handling
- MongoDB message persistence
- Online presence tracking
- JWT-based auth endpoints
- A modern React landing page frontend

## Features

- `POST /api/auth/register` and `POST /api/auth/login`
- `GET /api/health` health endpoint
- JWT-authenticated Socket.IO connections
- Room join/leave, message send/broadcast, typing indicators
- Presence updates scoped to relevant rooms
- React + TypeScript + Tailwind + Framer Motion marketing page

## Tech Stack

### Frontend
- React + TypeScript (Vite)
- TailwindCSS
- Framer Motion
- React Router
- Lucide Icons

### Backend
- Node.js + TypeScript
- Express
- Socket.IO
- MongoDB + Mongoose
- JWT auth + bcryptjs

### Dev Tooling
- Concurrently
- ESLint + Prettier
- dotenv

## Local Setup

### 1) Install dependencies
```bash
npm install
npm install --workspace frontend
npm install --workspace backend
```

### 2) Configure environment variables

Create `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/synq
JWT_SECRET=replace_me
CLIENT_ORIGIN=http://localhost:5173
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000
```

### 3) Run development servers
```bash
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

## Scripts

Root (`/package.json`):

- `npm run dev` - run frontend + backend concurrently
- `npm run dev:frontend`
- `npm run dev:backend`
- `npm run build` - build both apps

## API Endpoints

### `GET /api/health`
Response example:

```json
{
  "status": "ok",
  "service": "synq-backend",
  "timestamp": "2026-02-26T10:00:00.000Z"
}
```

### `POST /api/auth/register`
Request:

```json
{
  "name": "Ada Lovelace",
  "email": "ada@example.com",
  "password": "strong-password"
}
```

Response:

```json
{
  "token": "jwt-token",
  "user": {
    "id": "65f...",
    "name": "Ada Lovelace",
    "email": "ada@example.com",
    "createdAt": "2026-02-26T10:00:00.000Z"
  }
}
```

### `POST /api/auth/login`
Request:

```json
{
  "email": "ada@example.com",
  "password": "strong-password"
}
```

Response:

```json
{
  "token": "jwt-token",
  "user": {
    "id": "65f...",
    "name": "Ada Lovelace",
    "email": "ada@example.com",
    "createdAt": "2026-02-26T10:00:00.000Z"
  }
}
```

## Socket Events

Client should connect with JWT:

```ts
io('http://localhost:5000', {
  auth: { token: '<jwt>' },
});
```

### Client -> Server

- `join_room`
```json
{ "roomId": "general" }
```

- `leave_room`
```json
{ "roomId": "general" }
```

- `send_message`
```json
{ "roomId": "general", "text": "Hello team" }
```

- `typing_start`
```json
{ "roomId": "general" }
```

- `typing_stop`
```json
{ "roomId": "general" }
```

### Server -> Client

- `receive_message`
```json
{
  "id": "65f...",
  "roomId": "general",
  "text": "Hello team",
  "sender": { "id": "65e...", "name": "Ada Lovelace" },
  "createdAt": "2026-02-26T10:05:00.000Z"
}
```

- `presence_update`
```json
{ "userId": "65e...", "status": "online" }
```

- `typing_start`
```json
{ "roomId": "general", "userId": "65e...", "name": "Ada Lovelace" }
```

- `typing_stop`
```json
{ "roomId": "general", "userId": "65e...", "name": "Ada Lovelace" }
```

- `error_event`
```json
{ "message": "Join the room before sending messages" }
```

## Screenshots

- Landing page screenshot (add later)
- Architecture preview screenshot (add later)
- Socket event testing screenshot (add later)
