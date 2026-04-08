from sqlalchemy.orm import Session
from models.meal import Meal
from models.nutrition import NutritionData
from schemas.meals import MealAddRequest
from datetime import datetime

class MealService:
    def __init__(self, db: Session):
        self.db = db

    def add_meal(self, user_id: str, req: MealAddRequest):
        # Mock macro calculation based on meal type for demo purposes
        macros = {
            'breakfast': {'cal': 350, 'pro': 15, 'car': 45, 'fat': 12},
            'lunch':     {'cal': 650, 'pro': 35, 'car': 60, 'fat': 22},
            'dinner':    {'cal': 550, 'pro': 40, 'car': 30, 'fat': 18},
            'snack':     {'cal': 200, 'pro': 8,  'car': 25, 'fat': 8},
        }
        
        m = macros.get(req.meal_type.lower(), macros['snack'])
        
        db_meal = Meal(
            user_id=user_id,
            meal_type=req.meal_type,
            notes=req.notes,
            total_calories=m['cal'],
            protein_g=m['pro'],
            carbs_g=m['car'],
            fat_g=m['fat']
        )
        self.db.add(db_meal)
        self.db.commit()
        self.db.refresh(db_meal)
        
        # In a full impl, we'd also add entries to meal_items table.
        # This is a simplified version for the core flow.
        
        return db_meal

    def get_user_meals(self, user_id: str):
        return self.db.query(Meal).filter(Meal.user_id == user_id).order_by(Meal.id.desc()).all()
