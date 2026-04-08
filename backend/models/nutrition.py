from db.database import Base
from sqlalchemy import Column, String, Float

class NutritionData(Base):
    __tablename__ = "nutrition_data"
    food_id = Column(String(100), primary_key=True)
    name = Column(String(255))
    calories_per_100g = Column(Float)
    protein_g = Column(Float)
    carbs_g = Column(Float)
    fat_g = Column(Float)
