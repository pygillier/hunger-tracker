from datetime import datetime
from typing import Literal

from pydantic import BaseModel, Field


class HungerEventCreate(BaseModel):
    feeling: str = Field(min_length=1, max_length=120)
    note: str | None = Field(default=None, max_length=2000)


class HungerEventRead(BaseModel):
    id: int
    happened_at: datetime
    feeling: str
    note: str | None
    created_at: datetime

    model_config = {"from_attributes": True}


class MealEventCreate(BaseModel):
    food_name: str = Field(min_length=1, max_length=200)
    quantity_text: str = Field(min_length=1, max_length=80)
    note: str | None = Field(default=None, max_length=2000)


class MealEventRead(BaseModel):
    id: int
    happened_at: datetime
    food_name: str
    quantity_text: str
    note: str | None
    created_at: datetime

    model_config = {"from_attributes": True}


class TimelineItem(BaseModel):
    type: Literal["hunger", "meal"]
    id: int
    happened_at: datetime
    title: str
    detail: str | None


class TimelineResponse(BaseModel):
    items: list[TimelineItem]
