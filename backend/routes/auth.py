from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from services.auth_service import AuthService
from schemas.auth import RegisterRequest, LoginRequest, TokenResponse
from db.database import get_db

router = APIRouter()

@router.post('/register', response_model=TokenResponse, status_code=201)
def register(req: RegisterRequest, db: Session = Depends(get_db)):
    service = AuthService(db)
    if service.email_exists(req.email):
        raise HTTPException(status_code=400, detail='Email already registered')
    user = service.create_user(req.email, req.password, req.name)
    return service.generate_tokens(user)

@router.post('/login', response_model=TokenResponse)
def login(req: LoginRequest, db: Session = Depends(get_db)):
    service = AuthService(db)
    user = service.authenticate(req.email, req.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail='Invalid credentials',
            headers={'WWW-Authenticate': 'Bearer'}
        )
    return service.generate_tokens(user)

@router.post('/refresh', response_model=TokenResponse)
def refresh(refresh_token: str, db: Session = Depends(get_db)):
    service = AuthService(db)
    return service.refresh_access_token(refresh_token)
