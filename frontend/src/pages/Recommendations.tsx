import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import client from '../api/client';
import Layout from '../components/Layout';
import type { Recommendation } from '../types';

export default function Recommendations() {
    const queryClient = useQueryClient();
    const { data: recs, isLoading } = useQuery<Recommendation[]>({
        queryKey: ['recommendations'],
        queryFn: async () => {
            const { data } = await client.get('/recommendations');
            return data;
        },
    });

    const logMealMutation = useMutation({
        mutationFn: async (payload: any) => {
            await client.post('/meals/add', payload);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['meals'] });
            queryClient.invalidateQueries({ queryKey: ['dashboard'] });
            alert("Meal logged successfully!");
        }
    });

    const handleLog = (rec: Recommendation) => {
        logMealMutation.mutate({
            meal_type: (rec.category || 'snack').toLowerCase(),
            items: [{ food_id: rec.name, quantity_g: 100 }],
            notes: `Logged via AI Recommendation: ${rec.name}`
        });
    };

    return (
        <Layout>
            <header className="mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                    <div>
                        <h1 className="font-headline text-5xl font-black tracking-tight text-on-surface mb-2">Morning Update.</h1>
                        <p className="text-secondary font-medium flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>colors_spark</span>
                            AI AI Recommendations tailored for your recovery phase.
                        </p>
                    </div>
                    <div className="bg-surface-container p-4 rounded-xl text-right">
                        <div className="text-xs text-slate-500 font-bold uppercase tracking-tighter">Current Readiness</div>
                        <div className="text-3xl font-headline font-bold text-primary">88%</div>
                    </div>
                </div>

                <div className="glass-ai p-8 rounded-[2rem] ai-glow border-none relative overflow-hidden flex flex-col md:flex-row items-center gap-8">
                    <div className="relative z-10 flex-1">
                        <h2 className="font-headline text-2xl font-bold mb-3 text-on-surface">Your metabolic window is open.</h2>
                        <p className="text-on-surface-variant leading-relaxed max-w-xl text-sm">
                            Based on your recent activity and nutritional history, your body is primed for optimal nutrient absorption. We've curated options to hit your targets.
                        </p>
                    </div>
                    <div className="relative z-10 flex gap-4">
                        <div className="text-center">
                            <div className="w-16 h-16 rounded-full border-4 border-primary/20 border-t-primary flex items-center justify-center font-bold text-primary">
                                +450
                            </div>
                            <div className="text-[10px] mt-2 font-bold uppercase text-slate-500">kcal target</div>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 rounded-full border-4 border-secondary/20 border-t-secondary flex items-center justify-center font-bold text-secondary">
                                32g
                            </div>
                            <div className="text-[10px] mt-2 font-bold uppercase text-slate-500">protein</div>
                        </div>
                    </div>
                    <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-gradient-to-br from-primary-container/20 to-secondary-container/20 rounded-full blur-3xl"></div>
                </div>
            </header>

            <section className="grid grid-cols-1 md:grid-cols-12 gap-6 animate-in fade-in zoom-in-95 duration-700 delay-200">
                {isLoading ? (
                    <div className="col-span-12 py-20 text-center animate-pulse text-slate-400 font-bold uppercase tracking-widest">Consulting the AI Oracle...</div>
                ) : (
                    recs?.map((rec, i) => {
                        const isLarge = i === 0;
                        return (
                            <div
                                key={i}
                                className={`${isLarge ? 'md:col-span-8' : 'md:col-span-4'} bg-white rounded-[2rem] overflow-hidden flex flex-col ${isLarge ? 'md:flex-row' : ''} group shadow-sm hover:shadow-xl transition-all border border-surface-container`}
                            >
                                <div className={`${isLarge ? 'md:w-1/2' : ''} relative h-48 ${isLarge ? 'md:h-auto' : ''} overflow-hidden bg-surface-container`}>
                                    <img
                                        alt={rec.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                        src={`https://picsum.photos/seed/${rec.name.replace(/\s/g, '')}/800/600`}
                                    />
                                    {isLarge && (
                                        <div className="absolute top-4 left-4 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                                            Perfect Match
                                        </div>
                                    )}
                                </div>
                                <div className={`${isLarge ? 'md:w-1/2' : ''} p-8 flex flex-col`}>
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <div className="flex gap-2 mb-2">
                                                <span className="px-2 py-0.5 bg-secondary/10 text-secondary text-[10px] font-black rounded-full uppercase tracking-wider">{rec.category || 'Any'}</span>
                                                <span className="px-2 py-0.5 bg-tertiary/10 text-tertiary text-[10px] font-black rounded-full uppercase tracking-wider">{rec.time || 'All-day'}</span>
                                            </div>
                                            <h3 className="font-headline text-2xl font-bold text-on-surface">{rec.name}</h3>
                                        </div>
                                    </div>
                                    <p className="text-xs text-on-surface-variant leading-relaxed mb-6 line-clamp-3">
                                        {rec.description}
                                    </p>

                                    <div className="mt-auto flex items-center justify-between border-t border-surface-container pt-6">
                                        <div className="flex gap-4">
                                            <div>
                                                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Calories</div>
                                                <div className="text-xl font-headline font-black text-on-surface">{rec.calories}</div>
                                            </div>
                                            <div>
                                                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Protein</div>
                                                <div className="text-xl font-headline font-black text-primary">{rec.protein}g</div>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => handleLog(rec)}
                                            className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center hover:bg-on-primary-fixed-variant transition-all shadow-lg shadow-primary/20 active:scale-90"
                                        >
                                            <span className="material-symbols-outlined">add</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })
                )}

                {/* Surprise Me Card */}
                <div className="md:col-span-12 lg:col-span-4 bg-gradient-to-br from-primary to-primary-container rounded-[2rem] p-8 flex items-center justify-between border-none relative overflow-hidden group">
                    <div className="relative z-10">
                        <h4 className="text-white font-headline text-2xl font-black mb-1">Something New?</h4>
                        <p className="text-white/80 text-xs font-medium">Discover a recipe based on your pantry.</p>
                    </div>
                    <button className="relative z-10 w-14 h-14 bg-white/20 backdrop-blur-md border border-white/30 rounded-full flex items-center justify-center text-white hover:bg-white hover:text-primary transition-all active:scale-95">
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                    </button>
                    <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
                </div>
            </section>
        </Layout>
    );
}
