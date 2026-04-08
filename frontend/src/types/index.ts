export interface DashboardData {
    summary: { calories_today: number; calorie_goal: number; health_score: number };
    macros: {
        protein_g: number; carbs_g: number; fat_g: number;
        protein_goal_g: number; carbs_goal_g: number; fat_goal_g: number
    };
    streak_days: number;
    meals_today: number;
}

export interface Insight {
    type: 'info' | 'warning' | 'danger'; title: string;
    message: string; severity: 'low' | 'medium' | 'high';
}

export interface Recommendation {
    name: string;
    description: string;
    calories: number;
    protein: number;
    category?: string;
    time?: string;
}

export interface MealItem { food_id: string; quantity_g: number; }

export interface FoodResult {
    food_id: string; name: string;
    calories_per_100g: number; protein_g: number; carbs_g: number; fat_g: number;
}
