from fastapi import APIRouter
from psycopg.rows import dict_row
from app.db import pool

router = APIRouter(prefix="/api/qreads")

LIST_AREAS = """
    SELECT a.id, a.name
    FROM areas a;
"""

LIST_AMENITIES = """
    SELECT a.name
    FROM amenities a
    ORDER BY a.name;
"""

LIST_STUDENTS = """
    SELECT s.id, s.name
    FROM students s;
"""

@router.get("/areas")
def list_areas():
    with pool.connection() as conn:
        rows = conn.cursor(row_factory=dict_row).execute(LIST_AREAS).fetchall()
    return rows

@router.get("/amenities")
def list_amenities():
    with pool.connection() as conn:
        rows = conn.cursor(row_factory=dict_row).execute(LIST_AMENITIES).fetchall()
    return rows

@router.get("/students")
def list_students():
    with pool.connection() as conn:
        rows = conn.cursor(row_factory=dict_row).execute(LIST_STUDENTS).fetchall()
    return rows

