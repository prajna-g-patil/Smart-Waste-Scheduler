# Waste-Genie (scaffold)

This repository contains a minimal but functional scaffold for the Waste-Genie Smart Waste Scheduler & Tracker.

## Quick start with Docker (recommended)
1. Build & run:
   ```bash
   docker-compose up --build
   ```
2. Frontend: http://localhost:5173
   Backend API: http://localhost:4000/api

## Without Docker
- Start MongoDB locally or use Atlas and set MONGO_URI in backend/.env
- Backend:
  ```
  cd backend
  npm install
  cp .env.example .env
  # edit as needed
  npm run dev
  ```
- Frontend:
  ```
  cd frontend
  npm install
  npm run dev
  ```

This scaffold includes:
- MQTT ingestion service (backend) to receive device messages and upsert bins.
- Simple scheduler running every 5 minutes to detect full bins.
- React + Vite frontend with Tailwind placeholders.
