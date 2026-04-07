from fastapi import APIRouter
router = APIRouter()

@router.post('/add')
def add_meal():
    return {}

@router.get('/history')
def get_history():
    return []
