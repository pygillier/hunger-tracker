# ==================== Stage 1: Build frontend ====================
FROM node:22-alpine AS frontend-builder
WORKDIR /app
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci
COPY frontend/ .
# Client-side API calls go through nginx at /api
ENV NEXT_PUBLIC_API_BASE_URL=/api
RUN npm run build

# ==================== Stage 2: Backend dependencies ====================
FROM ghcr.io/astral-sh/uv:python3.12-bookworm-slim AS backend-deps
ENV UV_COMPILE_BYTECODE=1 UV_LINK_MODE=copy UV_NO_DEV=1
WORKDIR /app
RUN --mount=type=cache,target=/root/.cache/uv \
    --mount=type=bind,source=backend/uv.lock,target=uv.lock \
    --mount=type=bind,source=backend/pyproject.toml,target=pyproject.toml \
    uv sync --locked --no-install-project

# ==================== Stage 3: Final runtime ====================
FROM python:3.12-slim-bookworm

# Install Node.js 22, nginx, supervisord
RUN apt-get update \
    && apt-get install -y --no-install-recommends curl gnupg nginx supervisor \
    && curl -fsSL https://deb.nodesource.com/setup_22.x | bash - \
    && apt-get install -y --no-install-recommends nodejs \
    && apt-get purge -y --auto-remove curl gnupg \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Default env vars — override at runtime as needed
ENV DATABASE_URL=sqlite:////app/data/hunger_tracker.db \
    FRONTEND_ORIGIN=* \
    LOG_LEVEL=INFO

# Backend: virtual environment and source
COPY --from=backend-deps /app/.venv .venv
COPY backend/app ./backend/app
ENV PATH="/app/.venv/bin:$PATH"

# Frontend: Next.js standalone output
COPY --from=frontend-builder /app/public ./frontend/public
COPY --from=frontend-builder /app/.next/standalone ./frontend/
COPY --from=frontend-builder /app/.next/static ./frontend/.next/static

# Persistent data directory for SQLite
RUN mkdir -p /app/data

# Process manager and reverse proxy config
COPY nginx.conf /etc/nginx/sites-enabled/default
COPY supervisord.conf /etc/supervisor/conf.d/app.conf

VOLUME ["/app/data"]
EXPOSE 80

CMD ["/usr/bin/supervisord", "-n", "-c", "/etc/supervisor/supervisord.conf"]
