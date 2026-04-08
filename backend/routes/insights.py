from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from db.database import get_db
from utils.security import get_current_user
from models.user import User
from models.meal import Meal
from services.ai_engine import ai_engine, NutritionSummary
from datetime import datetime, date

router = APIRouter()

@router.get('/')
def get_insights(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    today = date.today()
    meals = db.query(Meal).filter(
        Meal.user_id == str(current_user.id),
        Meal.logged_at >= datetime.combine(today, datetime.min.time())
    ).all()
    
    cals_today = sum(m.total_calories for m in meals or [])
    
    summary = NutritionSummary(
        calories_today=cals_today,
        protein_g=0,
        carbs_g=0,
        fat_g=0,
        sugar_g=20, # dummy
        fiber_g=5, # dummy
        calorie_goal=2000,
        protein_goal=80
    )
    
    insights = ai_engine.get_insights(summary)
    return insights
