from db.database import SessionLocal, engine, Base
from models.user import User
from utils.jwt import get_password_hash
import uuid

def seed_user():
    # Ensure tables are created
    Base.metadata.create_all(bind=engine)
    
    db = SessionLocal()
    try:
        email = "shubham.gayakwad23@pcu.edu.in"
        password = "Shubh@1234"
        name = "shubh"
        
        existing_user = db.query(User).filter(User.email == email).first()
        if existing_user:
            print(f"User {email} already exists.")
            return

        user = User(
            id=str(uuid.uuid4()),
            email=email,
            password_hash=get_password_hash(password),
            name=name,
            is_active=True
        )
        db.add(user)
        db.commit()
        print(f"Successfully seeded user:")
        print(f"Email: {email}")
        print(f"Password: {password}")
    except Exception as e:
        print(f"Error seeding user: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    seed_user()
