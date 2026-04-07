from db.database import Base
from sqlalchemy import Column, String, Float, ForeignKey
import uuid

class Meal(Base):
    __tablename__ = "meals"
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String(36), ForeignKey("users.id"))
    meal_type = Column(String)
    notes = Column(String)
    total_calories = Column(Float)
