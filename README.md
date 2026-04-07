# Smart Food Advisor

> AI-powered nutrition tracking and personalised meal recommendations.

## Live Demo
- Frontend: https://smart-food-advisor-XXXX.web.app
- API: https://smart-food-advisor-api-XXXX-uc.a.run.app/docs

## Architecture
[Paste the architecture diagram here as an image]

## Tech Stack
| Layer | Tech |
|-------|------|
| Frontend | React 18 + TypeScript + Tailwind CSS |
| Backend | FastAPI + SQLAlchemy + Python 3.12 |
| Database | PostgreSQL 15 (Cloud SQL) |
| Hosting | Firebase + Cloud Run |

## Local Development
```bash
# Clone
git clone https://github.com/your-username/smart-food-advisor

# Backend
cd backend && python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # Fill in your values
uvicorn main:app --reload

# Frontend
cd frontend && npm install
cp .env.example .env.local
npm run dev
```

## API Usage
```bash
# Register
curl -X POST https://API_URL/auth/register \
  -H 'Content-Type: application/json' \
  -d '{"email":"you@example.com","password":"pass","name":"You"}'

# Log a meal
curl -X POST https://API_URL/meals/add \
  -H 'Authorization: Bearer TOKEN' \
  -H 'Content-Type: application/json' \
  -d '{"meal_type":"lunch","items":[{"food_id":"usda_11233","quantity_g":150}]}'
```
