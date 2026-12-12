from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.db import pool
from app.routes import listings
from app.routes import qreads


@asynccontextmanager
async def lifespan(app: FastAPI):
    pool.open()
    yield
    pool.close()


app = FastAPI(title="CS348 Project API", lifespan=lifespan)

# The React dev server runs on a different port, so the browser needs CORS.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174"],
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(listings.router)
app.include_router(qreads.router)

@app.get("/api/health")
def health():
    """Checks the API is up and the database answers."""
    with pool.connection() as conn:
        conn.execute("SELECT 1")
    return {"status": "ok"}
