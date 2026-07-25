# Slide Decks

Upload self-contained HTML slide decks and present them in one click.

- `backend/` — Django + Django REST Framework API (stores decks, serves deck files)
- `frontend/` — React (Vite) UI (library grid, upload, fullscreen Present mode)

## Requirements

- Python >= 3.12 (required by Django 6.0)
- Node.js >= 18, npm

## Backend setup

```bash
cd backend
python3 -m venv venv
./venv/bin/pip install -r requirements.txt
./venv/bin/python manage.py migrate
./venv/bin/python manage.py runserver 8000
```

API runs at `http://127.0.0.1:8000`. Uploaded decks are stored under `backend/media/decks/`
(gitignored) and `backend/db.sqlite3` (gitignored) is created by the `migrate` step above.

## Frontend setup

```bash
cd frontend
npm install
npm run dev -- --host
```

App runs at `http://localhost:5173` and expects the API at `http://127.0.0.1:8000` (hardcoded
in `frontend/src/api.js`).

Run both servers at the same time to use the app.
