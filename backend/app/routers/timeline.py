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
    meal_items = crud.list_meal_events(db, limit=limit, offset=offset)

    items = [
        schemas.TimelineItem(
            type="meal",
            id=event.id,
            happened_at=event.happened_at,
            title=" ".join(filter(None, [event.food_name, f"({event.quantity_text})" if event.quantity_text else None])) or event.feeling,
            detail=f"{event.feeling}{' — ' + event.note if event.note else ''}",
        )
        for event in meal_items
    ]

    return schemas.TimelineResponse(items=items)
