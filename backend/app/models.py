from datetime import datetime, timezone

from sqlalchemy import DateTime, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from .db import Base


def utcnow() -> datetime:
    return datetime.now(timezone.utc)


class MealEvent(Base):
    __tablename__ = "meal_events"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    happened_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, index=True)
    feeling: Mapped[str] = mapped_column(String(120))
    food_name: Mapped[str | None] = mapped_column(String(200), nullable=True)
    quantity_text: Mapped[str | None] = mapped_column(String(80), nullable=True)
    note: Mapped[str | None] = mapped_column(Text, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
