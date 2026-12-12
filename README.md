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
- **Tools:** Claude for design discussions and explanations
- **Schema review:** I designed the database myself, then used AI to check it for mistakes, such as missing constraints and the correct foreign key and cascade rules.
- **Debugging:** When I got stuck on errors, I used AI to help track down the cause in specific parts of the code.
- **Project setup:** I used AI for help with imports, installing dependencies, and connecting the React, FastAPI and PostgreSQL pieces.
- **React syntax:** I'm new to this tech stack, so I used AI for help with React and TypeScript syntax. Along the way I learned how state, useEffect and re-rendering work.
- **Learning pattern:** I'd get AI's help with one endpoint, understand how it worked, then use that knowledge to build the other endpoints and functions myself.
- **Stage 3:** AI explained where SQL injection could happen in my app, helped me choose the index and its column order, and explained transactions and isolation levels.
- **Verification:** I ran the queries and EXPLAIN myself in psql, tested the app and injection strings by hand, and checked the official psycopg and PostgreSQL documentation.
- **Changed or rejected:** AI once wrote a much larger Stage 3 change into my project. I reverted it to keep code I fully understand.

