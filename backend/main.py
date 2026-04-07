from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from config import settings
from db.database import engine, Base
from routes import auth, meals, foods, dashboard, recommendations, insights
import logging

logging.basicConfig(level=settings.LOG_LEVEL)
logger = logging.getLogger(__name__)

@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)  # Handled by Alembic in prod
    logger.info('Smart Food Advisor API started')
    yield
    logger.info('API shutdown')

app = FastAPI(
    title='Smart Food Advisor API',
    description='AI-powered nutritional intelligence backend',
    version='1.0.0',
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)

app.include_router(auth.router, prefix='/auth', tags=['Authentication'])
app.include_router(meals.router, prefix='/meals', tags=['Meals'])
app.include_router(foods.router, prefix='/foods', tags=['Foods'])
app.include_router(dashboard.router, prefix='/dashboard', tags=['Dashboard'])
app.include_router(recommendations.router, prefix='/recommendations', tags=['AI'])
app.include_router(insights.router, prefix='/insights', tags=['AI'])

@app.get('/health')
def health_check():
    return {'status': 'healthy', 'service': 'smart-food-advisor'}
