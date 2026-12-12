# CS348 Project

React + TypeScript (Vite) frontend, FastAPI backend, PostgreSQL, raw SQL via psycopg 3.

## Setup / run

PostgreSQL 18 runs via [Postgres.app](https://postgresapp.com) (port 5432), database `cs348`.

```bash
# 1. Database: open Postgres.app and click Start, then:
psql cs348                          # SQL shell (after Postgres.app PATH setup)

# 2. Backend (http://localhost:8000, docs at /docs)
conda deactivate                    # leave conda base first
cd backend
python3 -m venv .venv && source .venv/bin/activate   # first time only
pip install -r requirements.txt                       # first time only
cp .env.example .env                                  # first time only
uvicorn app.main:app --reload --port 8000

# 3. Frontend (http://localhost:5173)
cd frontend && npm install && npm run dev
```

Check: `curl localhost:8000/api/health` returns `{"status":"ok"}`.

## AI Usage
- **Tools:** Claude Code.
- **Tasks:** _(fill in as the project grows)_
- **Verification:** _(how I checked and changed the output)_
