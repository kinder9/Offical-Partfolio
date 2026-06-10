# Full Stack Portfolio Website

A modern portfolio website for Emir Ibragimov built with React, TypeScript, SCSS, FastAPI, and PostgreSQL.

## Structure

- frontend/ — Vite + React + TypeScript + SCSS client
- backend/ — FastAPI API with PostgreSQL persistence
- docker-compose.yml — PostgreSQL service for local development

## Quick start

### 1) Start PostgreSQL

```bash
docker compose up -d
```

### 2) Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### 3) Frontend

```bash
cd frontend
npm install
npm run dev
```

Open the frontend at http://localhost:5173 and the API at http://localhost:8000/docs.

## Features

- Responsive desktop, tablet, and mobile layout
- Dark and light theme toggle
- Hero, about, skills, projects, experience, services, and contact sections
- Project filtering by category
- Framer Motion animations
- Contact form persistence in PostgreSQL
