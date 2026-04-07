from datetime import datetime, time
from typing import List, Dict, Any
from dataclasses import dataclass

@dataclass
class NutritionSummary:
    calories_today: float
    protein_g: float
    carbs_g: float
    fat_g: float
    sugar_g: float
    fiber_g: float
    calorie_goal: int
    protein_goal: float

class AIEngine:
    """Rule-based nutrition intelligence. MVP. Extend with ML classifier."""

    MEAL_WINDOWS = {
        'breakfast': (time(5, 0),  time(10, 30)),
        'lunch':     (time(11, 0), time(14, 0)),
        'snack':     (time(14, 0), time(17, 30)),
        'dinner':    (time(17, 30), time(21, 0)),
    }

    def get_insights(self, summary: NutritionSummary) -> List[Dict]:
        insights = []
        pct = summary.calories_today / max(summary.calorie_goal, 1)

        if pct > 1.1:
            insights.append({'type': 'warning', 'title': 'Calorie overrun',
                'message': f'You are {int((pct-1)*100)}% over your daily goal.',
                'severity': 'high'})

        elif pct > 0.9:
            insights.append({'type': 'info', 'title': 'Approaching calorie limit',
                'message': 'Consider a light dinner to stay within goal.',
                'severity': 'medium'})

        protein_pct = summary.protein_g / max(summary.protein_goal, 1)
        if protein_pct < 0.5 and datetime.now().hour > 14:
            insights.append({'type': 'warning', 'title': 'Protein deficiency',
                'message': f'Only {summary.protein_g:.0f}g protein so far. Add a high-protein meal.',
                'severity': 'medium'})

        if summary.sugar_g > 50:
            insights.append({'type': 'danger', 'title': 'High sugar intake',
                'message': f'{summary.sugar_g:.0f}g sugar detected. WHO recommends under 50g/day.',
                'severity': 'high'})

        if summary.fiber_g < 10 and datetime.now().hour > 16:
            insights.append({'type': 'info', 'title': 'Low fiber',
                'message': 'Add vegetables, legumes, or whole grains to boost fiber.',
                'severity': 'low'})

        return insights

    def get_recommendations(self, summary: NutritionSummary,
                           meal_history: List[str]) -> List[Dict]:
        recs = []
        now = datetime.now()
        meal_type = self._infer_meal_type(now.time())
        remaining_cal = summary.calorie_goal - summary.calories_today

        if remaining_cal < 200:
            recs.append({'food': 'Green salad with olive oil',
                'reason': 'Very low calorie remaining', 'calories': 80})
        elif summary.protein_g < summary.protein_goal * 0.6:
            recs.append({'food': 'Grilled chicken breast (150g)',
                'reason': 'Protein boost needed', 'calories': 248})
            recs.append({'food': 'Greek yoghurt (200g)',
                'reason': 'Quick protein hit', 'calories': 130})
        elif meal_type == 'breakfast':
            recs.append({'food': 'Oatmeal with banana',
                'reason': 'Complex carbs for sustained energy', 'calories': 280})
        elif meal_type == 'lunch':
            recs.append({'food': 'Quinoa grain bowl',
                'reason': 'Balanced macros for midday', 'calories': 420})
        else:
            recs.append({'food': 'Salmon with steamed broccoli',
                'reason': 'Protein + fiber to close the day', 'calories': 380})

        return recs[:3]

    def compute_health_score(self, summary: NutritionSummary) -> int:
        score = 100
        pct = summary.calories_today / max(summary.calorie_goal, 1)
        if pct > 1.15: score -= 25
        elif pct > 1.05: score -= 10
        protein_pct = summary.protein_g / max(summary.protein_goal, 1)
        if protein_pct < 0.5: score -= 20
        elif protein_pct < 0.75: score -= 10
        if summary.sugar_g > 50: score -= 15
        if summary.fiber_g < 15: score -= 10
        return max(0, min(100, score))

    def _infer_meal_type(self, t: time) -> str:
        for meal, (start, end) in self.MEAL_WINDOWS.items():
            if start <= t <= end:
                return meal
        return 'snack'

ai_engine = AIEngine()  # Singleton
