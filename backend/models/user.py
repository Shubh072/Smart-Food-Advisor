from db.database import Base
from sqlalchemy import Column, String, Boolean
import uuid

class User(Base):
    __tablename__ = "users"
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    email = Column(String, unique=True, index=True)
    password_hash = Column(String)
    name = Column(String)
    is_active = Column(Boolean, default=True)
