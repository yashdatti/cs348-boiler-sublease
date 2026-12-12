# Boiler Sublease (CS348 Project)

A web app where Purdue students post, search and manage apartment subleases.

**Stack:** React + TypeScript (Vite), FastAPI (Python), PostgreSQL, raw SQL with psycopg 3.

## How to run
1. Start PostgreSQL (Postgres.app) and load the database:
   psql cs348 -f backend/sql/schema.sql
   psql cs348 -f backend/sql/seed.sql
2. Backend:
   cd backend && python3 -m venv .venv && source .venv/bin/activate
   pip install -r requirements.txt && cp .env.example .env
   uvicorn app.main:app --reload --port 8000
3. Frontend:
   cd frontend && npm install && npm run dev
4. Open http://localhost:5173

## Stage 3 summary
- **SQL injection:** every query uses parameterized placeholders (%s), so user input is sent separately from the SQL.
- **Index:** listings(area_id, rent) supports the search report's area and rent filters (FILTER_SQL, STATS_SQL).
- **Transactions:** each request runs in one READ COMMITTED transaction; writes to the same listing wait on row locks.

## AI Usage
- **Tools:** Claude (chat) for design discussions and explanations; Claude Code for code changes I reviewed.
- **What it helped with:** [seed data, API routes, React page, ERD], choosing and explaining the index, explaining SQL injection, transactions and isolation levels, and reviewing my demo script.
- **How I verified it:** [ran the queries and EXPLAIN myself in psql, tested the app and injection strings by hand, and checked the official psycopg and PostgreSQL documentation].
- **What I changed or rejected:** [e.g., reverted a larger AI-written Stage 3 change to keep code I fully understand].
