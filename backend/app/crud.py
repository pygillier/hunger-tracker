from sqlalchemy import select
from sqlalchemy.orm import Session

from . import models, schemas


def create_hunger_event(db: Session, payload: schemas.HungerEventCreate) -> models.HungerEvent:
    item = models.HungerEvent(feeling=payload.feeling.strip(), note=(payload.note.strip() if payload.note else None))
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


def list_hunger_events(db: Session, limit: int, offset: int) -> list[models.HungerEvent]:
    stmt = select(models.HungerEvent).order_by(models.HungerEvent.happened_at.desc()).limit(limit).offset(offset)
    return list(db.scalars(stmt).all())


def create_meal_event(db: Session, payload: schemas.MealEventCreate) -> models.MealEvent:
    item = models.MealEvent(
        food_name=payload.food_name.strip(),
        quantity_text=payload.quantity_text.strip(),
        note=(payload.note.strip() if payload.note else None),
    )
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


def list_meal_events(db: Session, limit: int, offset: int) -> list[models.MealEvent]:
    stmt = select(models.MealEvent).order_by(models.MealEvent.happened_at.desc()).limit(limit).offset(offset)
    return list(db.scalars(stmt).all())
