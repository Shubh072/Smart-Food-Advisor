from sqlalchemy.orm import Session
from models.user import User
from utils.jwt import get_password_hash, verify_password, create_access_token, create_refresh_token, decode_token
from schemas.auth import TokenResponse

class AuthService:
    def __init__(self, db: Session):
        self.db = db

    def email_exists(self, email: str) -> bool:
        return self.db.query(User).filter(User.email == email).first() is not None
        
    def create_user(self, email, password, name):
        hashed_password = get_password_hash(password)
        db_user = User(email=email, password_hash=hashed_password, name=name)
        self.db.add(db_user)
        self.db.commit()
        self.db.refresh(db_user)
        return db_user

    def authenticate(self, email, password):
        user = self.db.query(User).filter(User.email == email).first()
        if not user:
            return None
        if not verify_password(password, user.password_hash):
            return None
        return user

    def generate_tokens(self, user):
        user_data = {"sub": str(user.id), "email": user.email, "name": user.name}
        access_token = create_access_token(data=user_data)
        refresh_token = create_refresh_token(data=user_data)
        return {
            "access_token": access_token,
            "refresh_token": refresh_token,
            "token_type": "bearer",
            "expires_in": 1800
        }

    def refresh_access_token(self, refresh_token):
        payload = decode_token(refresh_token)
        if not payload or not payload.get("refresh"):
            from fastapi import HTTPException, status
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid refresh token")
        
        user_id = payload.get("sub")
        user = self.db.query(User).filter(User.id == user_id).first()
        if not user:
             from fastapi import HTTPException, status
             raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User not found")
             
        return self.generate_tokens(user)
