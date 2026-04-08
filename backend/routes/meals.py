from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from db.database import get_db
from schemas.meals import MealAddRequest
from services.meal_service import MealService
from utils.security import get_current_user
from models.user import User

router = APIRouter()

@router.post('/add', status_code=201)
def add_meal(req: MealAddRequest, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    service = MealService(db)
    meal = service.add_meal(str(current_user.id), req)
    return {"meal_id": str(meal.id), "total_calories": meal.total_calories}

@router.get('/history')
def get_history(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    service = MealService(db)
    meals = service.get_user_meals(str(current_user.id))
    return meals
