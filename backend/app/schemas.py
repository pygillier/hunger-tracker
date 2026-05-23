from datetime import datetime
from typing import Literal

from pydantic import BaseModel, Field


class MealEventCreate(BaseModel):
    feeling: str = Field(min_length=1, max_length=120)
    food_name: str | None = Field(default=None, max_length=200)
    quantity_text: str | None = Field(default=None, max_length=80)
    note: str | None = Field(default=None, max_length=2000)


class MealEventRead(BaseModel):
    id: int
    happened_at: datetime
    feeling: str
    food_name: str | None
    quantity_text: str | None
    note: str | None
    created_at: datetime

    model_config = {"from_attributes": True}


class TimelineItem(BaseModel):
    type: Literal["meal"]
    id: int
    happened_at: datetime
    title: str
    detail: str | None


class TimelineResponse(BaseModel):
    items: list[TimelineItem]
