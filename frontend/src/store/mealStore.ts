import { create } from 'zustand';

interface MealState {
    meals: any[];
    addMeal: (meal: any) => void;
}

export const useMealStore = create<MealState>((set) => ({
    meals: [],
    addMeal: (meal) => set((state) => ({ meals: [...state.meals, meal] }))
}));
