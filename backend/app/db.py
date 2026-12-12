"""Database connection pool.

One pool is created at app startup and shared by all requests. Routes borrow a
connection with `with pool.connection() as conn:`; the connection is returned to
the pool afterwards, and the transaction is committed on success / rolled back
on an exception.
"""
import os

from dotenv import load_dotenv
from psycopg_pool import ConnectionPool

load_dotenv()

pool = ConnectionPool(
    conninfo=os.environ["DATABASE_URL"],
    min_size=1,
    max_size=5,
    open=False,  # opened explicitly in main.py's lifespan
)
