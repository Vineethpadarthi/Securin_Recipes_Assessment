from typing import Optional, Tuple

from sqlalchemy import Float, String, cast, func, text
from sqlalchemy.orm import Session

from .models import Recipe


def count_recipes(db: Session) -> int:
    return db.query(Recipe).count()


def get_recipes(db: Session, page: int, limit: int):
    offset = (page - 1) * limit
    q = (
        db.query(Recipe)
        .order_by(text("rating DESC NULLS LAST"))
        .offset(offset)
        .limit(limit)
    )
    return q.all()


# Dynamic search with operators
# calories are stored like "389 kcal" inside JSON; extract numeric using regexp in Postgres


def search_recipes(
    db: Session,
    title: Optional[str],
    cuisine: Optional[str],
    rating: Optional[Tuple[str, float]],
    total_time: Optional[Tuple[str, float]],
    calories: Optional[Tuple[str, float]],
):
    q = db.query(Recipe)

    if title:
        q = q.filter(Recipe.title.ilike(f"%{title}%"))
    if cuisine:
        q = q.filter(Recipe.cuisine.ilike(f"%{cuisine}%"))

    # rating & total_time simple numeric columns
    def apply_num_filter(col, op, val):
        if op == "<":
            return col < val
        if op == "<=":
            return col <= val
        if op == ">":
            return col > val
        if op == ">=":
            return col >= val
        return col == val

    if rating:
        op, val = rating
        q = q.filter(apply_num_filter(Recipe.rating, op, val))

    if total_time:
        op, val = total_time
        q = q.filter(apply_num_filter(Recipe.total_time, op, val))

    if calories:
        op, val = calories
        # Extract numeric from nutrients->>'calories' (e.g., "389 kcal")
        cal_text = cast(Recipe.nutrients["calories"].astext, String)
        numeric = cast(func.regexp_replace(cal_text, r'[^0-9\.]', '', 'g'), Float)
        q = q.filter(apply_num_filter(numeric, op, val))

    return q.order_by(text("rating DESC NULLS LAST")).all()