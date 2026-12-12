from psycopg.rows import dict_row
from fastapi import APIRouter, HTTPException, Query

from app.db import pool

router = APIRouter(prefix="/api/listings")

INSERT_SQL = """ 
INSERT INTO listings (student_id, area_id, title, address, rent, bedrooms,
                      bathrooms, furnished, available_from, available_to, description)
VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
RETURNING id;
"""

INSERT_AMENITY_SQL = """
INSERT INTO listings_amenities (listing_id, amenity_name) VALUES (%s, %s);
"""

DELETE_LISTING = """
DELETE FROM listings
WHERE id = %s;
"""

UPDATE_LISTING = """
UPDATE listings
SET area_id = %s, title = %s, address = %s, rent = %s, bedrooms = %s,
    bathrooms = %s, furnished = %s, available_from = %s,
    available_to = %s, description = %s, status = %s
WHERE id = %s;
"""

DELETE_AMENITIES = """
DELETE FROM listings_amenities
WHERE listing_id = %s;
"""

FILTER_SQL = """
SELECT l.id, l.student_id, l.area_id, l.title, l.address, l.rent, l.bedrooms, l.bathrooms,
       l.furnished, l.available_from, l.available_to, l.description, l.status,
       a.name AS area,
       s.name AS lister,
       array_remove(array_agg(la.amenity_name), NULL) AS amenities
FROM listings l
JOIN areas a ON a.id = l.area_id
JOIN students s ON s.id = l.student_id
LEFT JOIN listings_amenities la ON la.listing_id = l.id
WHERE (%(area_id)s::int      IS NULL OR l.area_id = %(area_id)s)
  AND (%(min_rent)s::numeric IS NULL OR l.rent >= %(min_rent)s)
  AND (%(max_rent)s::numeric IS NULL OR l.rent <= %(max_rent)s)
GROUP BY l.id, a.name, s.name
HAVING array_agg(la.amenity_name::text) @> %(amenities)s::text[]
ORDER BY l.id;
"""

# Same filters as FILTER_SQL, but one summary row instead of one row per listing.
# The amenity line: the listing must have as many of the chosen amenities as were chosen
# (so choosing none matches every listing).
STATS_SQL = """
SELECT COUNT(*) AS num_listings,
       AVG(l.rent) AS avg_rent,
       MIN(l.rent) AS min_rent,
       MAX(l.rent) AS max_rent
FROM listings l
WHERE (%(area_id)s::int      IS NULL OR l.area_id = %(area_id)s)
  AND (%(min_rent)s::numeric IS NULL OR l.rent >= %(min_rent)s)
  AND (%(max_rent)s::numeric IS NULL OR l.rent <= %(max_rent)s)
  AND (SELECT COUNT(*) FROM listings_amenities la
       WHERE la.listing_id = l.id AND la.amenity_name = ANY(%(amenities)s::text[]))
      = cardinality(%(amenities)s::text[]);
"""


@router.get("/stats")
def listing_stats(area_id: int | None = None,
                  min_rent: float | None = None,
                  max_rent: float | None = None,
                  amenities: list[str] = Query(default=[])):
    params = {"area_id": area_id, "min_rent": min_rent,
              "max_rent": max_rent, "amenities": amenities}
    with pool.connection() as conn:
        return conn.cursor(row_factory=dict_row).execute(STATS_SQL, params).fetchone()


@router.get("")
def list_listings(area_id: int | None = None,
                  min_rent: float | None = None,
                  max_rent: float | None = None,
                  amenities: list[str] = Query(default=[])):
    params = {"area_id": area_id, "min_rent": min_rent,
              "max_rent": max_rent, "amenities": amenities}
    with pool.connection() as conn:
        rows = conn.cursor(row_factory=dict_row).execute(FILTER_SQL, params).fetchall()
    return rows


@router.post("")
def create_listing(body: dict):
    with pool.connection() as conn:
        new_id = conn.execute(INSERT_SQL, (
            body["student_id"], body["area_id"], body["title"], body["address"],
            body["rent"], body["bedrooms"], body["bathrooms"], body["furnished"],
            body["available_from"], body["available_to"], body["description"],
        )).fetchone()[0]
        for amenity in body["amenities"]:
            conn.execute(INSERT_AMENITY_SQL, (new_id, amenity))
    return {"id": new_id}   


@router.delete("/{listing_id}")
def delete_listing(listing_id: int):
    with pool.connection() as conn:
        result = conn.execute(DELETE_LISTING, (listing_id, ))
        if result.rowcount == 0: 
            raise HTTPException(status_code=404, detail="Listing does not exist.")
    return {"delete": listing_id}


@router.put("/{listing_id}")
def update_listing(listing_id: int, body: dict):
    with pool.connection() as conn:
        result = conn.execute(UPDATE_LISTING, (
            body["area_id"], body["title"], body["address"], body["rent"],
            body["bedrooms"], body["bathrooms"], body["furnished"],
            body["available_from"], body["available_to"], body["description"],
            body["status"],
            listing_id, 
        ))
        if result.rowcount == 0:
            raise HTTPException(status_code=404, detail="Listing does not exist.")

        conn.execute(DELETE_AMENITIES, (listing_id, ))
        for amenity in body["amenities"]:
            conn.execute(INSERT_AMENITY_SQL, (listing_id, amenity))
    return {"updated": listing_id}