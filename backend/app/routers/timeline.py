from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from .. import crud, schemas
from ..db import get_db

router = APIRouter(prefix="/timeline", tags=["timeline"])


@router.get("", response_model=schemas.TimelineResponse)
def get_timeline(
    limit: int = Query(default=50, ge=1, le=200),
    offset: int = Query(default=0, ge=0),
    db: Session = Depends(get_db),
) -> schemas.TimelineResponse:
    hunger_items = crud.list_hunger_events(db, limit=limit, offset=offset)
    meal_items = crud.list_meal_events(db, limit=limit, offset=offset)

    items: list[schemas.TimelineItem] = []
    for event in hunger_items:
        items.append(
            schemas.TimelineItem(
                type="hunger",
                id=event.id,
                happened_at=event.happened_at,
                title=event.feeling,
                detail=event.note,
            )
        )

    for event in meal_items:
        items.append(
            schemas.TimelineItem(
                type="meal",
                id=event.id,
                happened_at=event.happened_at,
                title=f"{event.food_name} ({event.quantity_text})",
                detail=event.note,
            )
        )

    items.sort(key=lambda value: value.happened_at, reverse=True)
    return schemas.TimelineResponse(items=items[offset : offset + limit])
