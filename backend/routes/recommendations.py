from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from db.database import get_db
from utils.security import get_current_user
from models.user import User

router = APIRouter()

@router.get('/')
def get_recommendations(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    # AI Logic would go here to suggest food based on user profile
    # Returning high-quality mock recommendations for the demo
    return [
        {
            "name": "Grilled Salmon with Asparagus",
            "description": "Rich in Omega-3 and high protein. Perfect for your muscle recovery goals.",
            "calories": 450,
            "protein": 35,
            "category": "Dinner",
            "time": "Evening"
        },
        {
            "name": "Greek Yogurt Bowl",
            "description": "High in probiotics and protein. Great choice for a healthy morning start.",
            "calories": 250,
            "protein": 18,
            "category": "Breakfast",
            "time": "Morning"
        },
        {
            "name": "Quinoa & Black Bean Salad",
            "description": "Fiber-rich and plant-based protein. Excellent for midday energy.",
            "calories": 380,
            "protein": 12,
            "category": "Lunch",
            "time": "Afternoon"
        }
    ]
