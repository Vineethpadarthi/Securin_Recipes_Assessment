import json
import os
from sqlalchemy.orm import Session
from app.db import engine, SessionLocal
from app.models import Recipe
from app.utils import to_int_or_none, to_float_or_none


DATA_PATH = os.getenv("DATA_PATH", "/app/sample-data.json")


# Ensure table exists
from app.db import Base
Base.metadata.create_all(bind=engine)


def clean_record(rec: dict):
    return {
        "cuisine": rec.get("cuisine"),
        "title": rec.get("title"),
        "rating": to_float_or_none(rec.get("rating")),
        "prep_time": to_int_or_none(rec.get("prep_time")),
        "cook_time": to_int_or_none(rec.get("cook_time")),
        "total_time": to_int_or_none(rec.get("total_time")),
        "description": rec.get("description"),
        "nutrients": rec.get("nutrients") or None,
        "serves": rec.get("serves"),
    }


def run_seed():
    with open(DATA_PATH, "r", encoding="utf-8") as f:
        data = json.load(f)
    if not isinstance(data, list):
        raise ValueError("JSON root must be a list of recipe objects")

    db: Session = SessionLocal()
    try:
        for rec in data:
            cleaned = clean_record(rec)
            db.add(Recipe(**cleaned))
        db.commit()
        print(f"Inserted {len(data)} recipes.")
    finally:
        db.close()


if __name__ == "__main__":
    run_seed()