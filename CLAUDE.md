# CS348 Project — Context for Claude

## Who / what
Purdue CS student building the CS348 (databases) semester project: a database-backed web app.
Grading focuses on the **back-end**: the SQL and the code that talks to the database. The UI only has to be usable.
Also a resume project for new-grad SWE roles: clean, idiomatic, growable code.

**AI policy:** AI use is allowed, but the student must understand and explain ALL code, schema decisions, indexes,
SQL-injection protection, and transaction/isolation choices in a recorded demo. So:
- Keep code simple and readable. No clever abstractions.
- Briefly explain non-obvious decisions when writing code.
- README needs an "AI Usage" section: tools used, what they helped with, how output was checked or changed.
- Act as a learning partner: build in small pieces, explain, quiz on what must be defended in the demo.

## Deadlines
- **Stage 2: Wed 11/11/2026** (current priority)
- Stage 3: 12/11/2026
- Extra credit (cloud hosting): live 12/11 to 12/23/2026, then tear down.

## Status
- Tech stack set up. App: **Boiler Sublease** (Purdue student subleases). Schema chosen by the user in `backend/sql/schema.sql`
  (students, areas, listings = main CRUD table, amenities, listings_amenities, interested). **Follow it as written;
  suggest changes but never alter the schema without the user's approval.** Loaded into db `cs348`.
- Not yet built: seed data, API routes, frontend pages.

## Tech stack (decided)
- Frontend: React + TypeScript + Vite (`frontend/`, dev server on 5173/5174)
- Backend: Python, FastAPI, uvicorn (`backend/`, own venv at `backend/.venv`; run `conda deactivate` first)
- DB driver: psycopg 3 with **raw SQL**, no ORM (SQL must be visible in the demo). Pool in `backend/app/db.py`.
- Database: PostgreSQL 18 via Postgres.app (standard Mac install), db `cs348`. Real row locking and isolation levels for Stage 3.
- Config via `backend/.env` (`DATABASE_URL=postgresql://localhost/cs348`), gitignored.
- All free and open source.

## Layout
```
frontend/            React + TS + Vite
backend/app/         main.py (FastAPI, CORS), db.py (pool), routes/
backend/sql/         schema.sql, seed.sql (to be written)
README.md            setup + "AI Usage" (to be written)
```

## Course requirements
**Req 1 (CRUD):** UI to add/edit/delete rows in ONE main table (plus supporting child/join rows).
**Req 2 (Report):** user picks filters, app shows matching rows plus statistics. Dropdowns MUST load from the DB
via API endpoints, never hard-coded.
**Stage 2 (65%):** DB design 10%; demo + code of Req 1 25%; demo + code of Req 2 25% (report shown before/after a data
change); UI built from DB data 5%. Demo 5-15 min.
**Stage 3 (25%):** SQL injection protection 7%; indexes tied to specific queries 6%; transactions/isolation 6%;
AI usage discussion 6%. Demo 5-10 min. Extra credit: cloud deploy (1% of course grade).
