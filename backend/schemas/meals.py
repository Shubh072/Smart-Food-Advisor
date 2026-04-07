from pydantic import BaseModel
from typing import List

class MealItemSchema(BaseModel):
    food_id: str
    quantity_g: float

class MealAddRequest(BaseModel):
    meal_type: str
    items: List[MealItemSchema]
    notes: str = ""
