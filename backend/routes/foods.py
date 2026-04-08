from fastapi import APIRouter, Query
import httpx

router = APIRouter()

@router.get('/search')
async def search_foods(q: str = Query(..., min_length=2)):
    # Mock search logic - in a real app, this would call USDA or Open Food Facts
    # For this demo, we'll return a few static items that match the query
    mock_foods = [
        {"id": "apple_01", "name": "Red Apple", "calories": 52, "protein": 0.3, "carbs": 14, "fat": 0.2},
        {"id": "chicken_01", "name": "Grilled Chicken Breast", "calories": 165, "protein": 31, "carbs": 0, "fat": 3.6},
        {"id": "egg_01", "name": "Boiled Egg", "calories": 155, "protein": 13, "carbs": 1.1, "fat": 11},
        {"id": "rice_01", "name": "White Rice (Cooked)", "calories": 130, "protein": 2.7, "carbs": 28, "fat": 0.3},
    ]
    
    results = [f for f in mock_foods if q.lower() in f['name'].lower()]
    return results
