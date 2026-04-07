from sqlalchemy.orm import Session

class AuthService:
    def __init__(self, db: Session):
        self.db = db

    def email_exists(self, email: str) -> bool:
        return False
        
    def create_user(self, email, password, name):
        return {"id": "1", "email": email, "name": name}

    def authenticate(self, email, password):
        if password == "pass":
            return {"id": "1", "email": email, "name": "You"}
        return None

    def generate_tokens(self, user):
        return {
            "access_token": "dummy_access_token",
            "refresh_token": "dummy_refresh_token",
            "token_type": "bearer",
            "expires_in": 1800
        }

    def refresh_access_token(self, refresh_token):
        return {
            "access_token": "new_dummy_access_token",
            "refresh_token": refresh_token,
            "token_type": "bearer",
            "expires_in": 1800
        }
