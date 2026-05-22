# Hunger Tracker

Small mobile-first web app to track:
- when you feel hungry (or want to eat)
- what you ate
- when each event happened

Stack:
- FastAPI
- SQLite
- Next.js (App Router + Tailwind)
- Docker Compose

## Project structure

- `backend/`: FastAPI API + SQLite models
- `frontend/`: Next.js mobile-first UI
- `docker-compose.yml`: local/self-hosted orchestration

## Features in this MVP

- Create-only hunger events
- Create-only meal events
- Timeline with mixed hunger + meal entries
- Free-text hunger feeling

## Run with Docker (recommended)

1. Create env file:

```bash
cp .env.example .env
```

2. Build and run:

```bash
docker compose up --build
```

3. Open:
- Frontend: http://localhost:3000
- Backend docs: http://localhost:8000/docs

SQLite file is persisted in the Docker volume `hunger_data`.

## Run locally without Docker

### Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Set this env var in frontend shell if needed:

```bash
export NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

## API endpoints

- `POST /hunger-events`
- `GET /hunger-events`
- `POST /meal-events`
- `GET /meal-events`
- `GET /timeline`
- `GET /health`
