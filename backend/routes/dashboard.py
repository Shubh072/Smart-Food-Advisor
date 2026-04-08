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
def get_dashboard(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    today = date.today()
    meals = db.query(Meal).filter(
        Meal.user_id == str(current_user.id),
        Meal.logged_at >= datetime.combine(today, datetime.min.time())
    ).all()
    
    cals_today = sum(m.total_calories for m in meals)
    protein_today = sum(m.protein_g for m in meals)
    carbs_today = sum(m.carbs_g for m in meals)
    fat_today = sum(m.fat_g for m in meals)
    
    # Mock goals for now (should come from user goals table)
    calorie_goal = 2000
    protein_goal = 80
    carbs_goal = 250
    fat_goal = 65
    
    summary = NutritionSummary(
        calories_today=cals_today,
        protein_g=protein_today,
        carbs_g=carbs_today,
        fat_g=fat_today,
        sugar_g=0,
        fiber_g=0,
        calorie_goal=calorie_goal,
        protein_goal=protein_goal
    )
    
    health_score = ai_engine.compute_health_score(summary)
    
    return {
        "summary": {
            "calories_today": cals_today,
            "calorie_goal": calorie_goal,
            "calories_remaining": calorie_goal - cals_today,
            "health_score": health_score
        },
        "macros": {
            "protein_g": protein_today, "protein_goal_g": protein_goal,
            "carbs_g": carbs_today, "carbs_goal_g": carbs_goal,
            "fat_g": fat_today, "fat_goal_g": fat_goal
        },
        "streak_days": 3, # Mock streak
        "meals_today": len(meals)
    }
