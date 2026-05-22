from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from .. import crud, schemas
from ..db import get_db

router = APIRouter(prefix="/meal-events", tags=["meal-events"])


@router.post("", response_model=schemas.MealEventRead, status_code=201)
def create_meal_event(payload: schemas.MealEventCreate, db: Session = Depends(get_db)) -> schemas.MealEventRead:
    return crud.create_meal_event(db, payload)


@router.get("", response_model=list[schemas.MealEventRead])
def list_meal_events(
    limit: int = Query(default=50, ge=1, le=200),
    offset: int = Query(default=0, ge=0),
    db: Session = Depends(get_db),
) -> list[schemas.MealEventRead]:
    return crud.list_meal_events(db, limit=limit, offset=offset)
