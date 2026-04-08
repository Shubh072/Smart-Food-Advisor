import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import client from '../api/client';
import Layout from '../components/Layout';
import MealCard from '../components/MealCard';

export default function FoodLog() {
    const queryClient = useQueryClient();
    const [mealType, setMealType] = useState('lunch');
    const [foodSearch, setFoodSearch] = useState('');

    const { data: history, isLoading } = useQuery({
        queryKey: ['meals'],
        queryFn: async () => {
            const { data } = await client.get('/meals/history');
            return data;
        },
    });

    const addMealMutation = useMutation({
        mutationFn: async (payload: any) => {
            const { data } = await client.post('/meals/add', payload);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['meals'] });
            queryClient.invalidateQueries({ queryKey: ['dashboard'] });
        }
    });

    const handleAddQuickMeal = () => {
        addMealMutation.mutate({
            meal_type: mealType,
            items: [{ food_id: 'quick_entry', quantity_g: 100 }],
            notes: "Quick entry from log"
        });
    };

    return (
        <Layout>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in duration-700">
                <div className="lg:col-span-8 space-y-8">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <h1 className="font-headline text-4xl font-black text-on-surface">Daily Log.</h1>
                        <div className="flex bg-white p-1.5 rounded-2xl shadow-lg shadow-slate-200/50 border border-slate-100">
                            {['breakfast', 'lunch', 'dinner', 'snack'].map(type => (
                                <button
                                    key={type}
                                    onClick={() => setMealType(type)}
                                    className={`px-6 py-2.5 rounded-xl text-xs font-black capitalize transition-all ${mealType === type ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-400 hover:text-primary'}`}
                                >
                                    {type}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-4">
                        {isLoading ? (
                            <div className="p-20 text-center text-slate-400 animate-pulse font-bold tracking-widest uppercase">Loading your history...</div>
                        ) : history?.length === 0 ? (
                            <div className="bg-white rounded-[3rem] p-20 text-center border-2 border-dashed border-slate-200 flex flex-col items-center">
                                <div className="w-20 h-20 bg-surface-container rounded-full flex items-center justify-center text-slate-300 mb-6">
                                    <span className="material-symbols-outlined text-4xl">restaurant</span>
                                </div>
                                <h3 className="text-2xl font-black text-on-surface font-headline">No meals logged today</h3>
                                <p className="text-slate-500 text-sm mt-2 max-w-xs">Start tracking your nutrition to see your AI-powered performance insights.</p>
                                <button className="mt-8 bg-primary/10 text-primary px-8 py-3 rounded-xl font-black text-sm hover:bg-primary/20 transition-all">Start Your First Log</button>
                            </div>
                        ) : (
                            history?.map((meal: any) => (
                                <MealCard key={meal.id} meal={meal} />
                            ))
                        )}
                    </div>
                </div>

                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-white rounded-[3rem] p-8 shadow-2xl shadow-slate-200/60 border border-slate-50 sticky top-24">
                        <div className="flex items-center gap-3 mb-8">
                            <span className="p-2 bg-primary/10 text-primary rounded-xl material-symbols-outlined font-black">add_task</span>
                            <h3 className="text-xl font-black text-on-surface font-headline italic">Log Entry</h3>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Search Database</label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        value={foodSearch}
                                        onChange={(e) => setFoodSearch(e.target.value)}
                                        placeholder="Type to search food..."
                                        className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl focus:ring-2 focus:ring-primary outline-none transition-all placeholder:text-slate-400 text-sm"
                                    />
                                    <span className="absolute right-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-300">search</span>
                                </div>
                            </div>

                            <div className="pt-4 space-y-3">
                                <button
                                    onClick={handleAddQuickMeal}
                                    className="w-full bg-primary text-white font-black py-4 rounded-2xl transition-all shadow-xl shadow-primary/30 hover:bg-on-primary-fixed-variant hover:-translate-y-0.5 active:translate-y-0"
                                >
                                    Quick Add {mealType}
                                </button>
                                <p className="text-[10px] text-slate-400 text-center font-bold uppercase tracking-tighter">AI-Assisted Logging Active</p>
                            </div>
                        </div>

                        <div className="mt-12 p-6 bg-surface-container-lowest rounded-3xl border border-surface-container">
                            <h4 className="text-xs font-black text-on-surface mb-3 flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary text-sm">tips_and_updates</span>
                                AI Tip
                            </h4>
                            <p className="text-[11px] text-slate-500 leading-relaxed italic">"You've been consistent with your breakfast log for 5 days. Keep it up!"</p>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
