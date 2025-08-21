from fastapi import FastAPI, Depends, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from .db import Base, engine, get_session
from .models import Recipe
from .schemas import RecipeOut, PaginatedRecipes
from .crud import count_recipes, get_recipes, search_recipes
from .utils import parse_op_value
from typing import Optional


app = FastAPI(title="Securin Recipes API")


# CORS for frontend dev
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Create tables if not exist
Base.metadata.create_all(bind=engine)


@app.get("/api/recipes", response_model=PaginatedRecipes)
def api_get_recipes(
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_session),
):
    total = count_recipes(db)
    data = get_recipes(db, page=page, limit=limit)
    return {"page": page, "limit": limit, "total": total, "data": data}


@app.get("/api/recipes/search", response_model=dict)
def api_search_recipes(
    title: Optional[str] = None,
    cuisine: Optional[str] = None,
    rating: Optional[str] = Query(None, description='e.g., ">=4.5"'),
    total_time: Optional[str] = Query(None, description='e.g., "<=120"'),
    calories: Optional[str] = Query(None, description='e.g., "<=400"'),
    db: Session = Depends(get_session),
):
    rating_op = parse_op_value(rating)
    total_time_op = parse_op_value(total_time)
    calories_op = parse_op_value(calories)

    results = search_recipes(
        db,
        title=title,
        cuisine=cuisine,
        rating=rating_op,
        total_time=total_time_op,
        calories=calories_op,
    )
    return {"data": results}