from db.database import Base
from sqlalchemy import Column, String, Float, ForeignKey, DateTime
import uuid
from datetime import datetime

class Meal(Base):
    __tablename__ = "meals"
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String(36), ForeignKey("users.id"))
    meal_type = Column(String(50))
    notes = Column(String(255))
    total_calories = Column(Float, default=0)
    protein_g = Column(Float, default=0)
    carbs_g = Column(Float, default=0)
    fat_g = Column(Float, default=0)
    logged_at = Column(DateTime, default=datetime.utcnow)
