from sqlalchemy import select
from sqlalchemy.orm import Session

from . import models, schemas


def create_meal_event(db: Session, payload: schemas.MealEventCreate) -> models.MealEvent:
    item = models.MealEvent(
        feeling=payload.feeling.strip(),
        food_name=(payload.food_name.strip() if payload.food_name else None),
        quantity_text=(payload.quantity_text.strip() if payload.quantity_text else None),
        note=(payload.note.strip() if payload.note else None),
    )
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


def list_meal_events(db: Session, limit: int, offset: int) -> list[models.MealEvent]:
    stmt = select(models.MealEvent).order_by(models.MealEvent.happened_at.desc()).limit(limit).offset(offset)
    return list(db.scalars(stmt).all())
