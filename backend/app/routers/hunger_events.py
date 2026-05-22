from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from .. import crud, schemas
from ..db import get_db

router = APIRouter(prefix="/hunger-events", tags=["hunger-events"])


@router.post("", response_model=schemas.HungerEventRead, status_code=201)
def create_hunger_event(payload: schemas.HungerEventCreate, db: Session = Depends(get_db)) -> schemas.HungerEventRead:
    return crud.create_hunger_event(db, payload)


@router.get("", response_model=list[schemas.HungerEventRead])
def list_hunger_events(
    limit: int = Query(default=50, ge=1, le=200),
    offset: int = Query(default=0, ge=0),
    db: Session = Depends(get_db),
) -> list[schemas.HungerEventRead]:
    return crud.list_hunger_events(db, limit=limit, offset=offset)
