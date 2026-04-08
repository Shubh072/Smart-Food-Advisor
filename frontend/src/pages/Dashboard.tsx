import { useQuery } from '@tanstack/react-query';
import client from '../api/client';
import Layout from '../components/Layout';
import MacroRing from '../components/MacroRing';
import InsightBadge from '../components/InsightBadge';
import type { DashboardData, Insight } from '../types';

export default function Dashboard() {
    const { data: dashboard, isLoading } = useQuery<DashboardData>({
        queryKey: ['dashboard'],
        queryFn: async () => {
            const { data } = await client.get('/dashboard');
            return data;
        },
    });

    const { data: insights } = useQuery<Insight[]>({
        queryKey: ['insights'],
        queryFn: async () => {
            const { data } = await client.get('/insights');
            return data;
        },
    });

    if (isLoading) return (
        <Layout>
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        </Layout>
    );

    const caloriesDone = dashboard?.summary.calories_today || 0;
    const caloriesGoal = dashboard?.summary.calorie_goal || 2000;
    const caloriesPercent = (caloriesDone / caloriesGoal) * 100;
    const caloriesRemaining = Math.max(0, caloriesGoal - caloriesDone);

    return (
        <Layout>
            <div className="space-y-8 animate-in fade-in duration-700">
                <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                    <div>
                        <h1 className="font-headline text-5xl font-black tracking-tight text-on-surface mb-2">Morning Update.</h1>
                        <p className="text-slate-500 text-lg font-medium">Your metabolic readiness and daily performance.</p>
                    </div>
                    <div className="bg-white p-6 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                            <span className="material-symbols-outlined font-black">favorite</span>
                        </div>
                        <div>
                            <div className="text-3xl font-black font-headline text-primary">{dashboard?.summary.health_score}</div>
                            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Health Score</div>
                        </div>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Main Progress Card */}
                    <div className="lg:col-span-8 space-y-8">
                        <div className="bg-white rounded-[3rem] p-10 shadow-2xl shadow-slate-200/60 border border-slate-50 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32"></div>

                            <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
                                <div className="relative w-56 h-56 flex-shrink-0">
                                    <MacroRing percent={caloriesPercent} color="var(--color-primary)" />
                                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                                        <span className="text-4xl font-black font-headline text-on-surface">{caloriesDone}</span>
                                        <span className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Kcal Eaten</span>
                                    </div>
                                </div>

                                <div className="flex-1 w-full grid grid-cols-2 gap-8">
                                    <div className="space-y-1">
                                        <div className="text-slate-400 text-xs font-black uppercase tracking-wider">Daily Goal</div>
                                        <div className="text-3xl font-black font-headline text-on-surface">{caloriesGoal} <span className="text-sm font-medium">kcal</span></div>
                                    </div>
                                    <div className="space-y-1">
                                        <div className="text-slate-400 text-xs font-black uppercase tracking-wider">Remaining</div>
                                        <div className="text-3xl font-black font-headline text-primary">{caloriesRemaining} <span className="text-sm font-medium">kcal</span></div>
                                    </div>
                                    <div className="space-y-1">
                                        <div className="text-slate-400 text-xs font-black uppercase tracking-wider">Meals Logged</div>
                                        <div className="text-3xl font-black font-headline text-on-surface">{dashboard?.meals_today}</div>
                                    </div>
                                    <div className="space-y-1">
                                        <div className="text-slate-400 text-xs font-black uppercase tracking-wider">Streak</div>
                                        <div className="text-3xl font-black font-headline text-orange-500 flex items-center gap-2">
                                            <span>🔥</span> {dashboard?.streak_days}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Macro Breakdown */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                { label: 'Protein', value: dashboard?.macros.protein_g, goal: dashboard?.macros.protein_goal_g, color: 'primary', unit: 'g' },
                                { label: 'Carbs', value: dashboard?.macros.carbs_g, goal: dashboard?.macros.carbs_goal_g, color: 'secondary', unit: 'g' },
                                { label: 'Fat', value: dashboard?.macros.fat_g, goal: dashboard?.macros.fat_goal_g, color: 'tertiary', unit: 'g' },
                            ].map((macro) => (
                                <div key={macro.label} className="bg-white rounded-3xl p-6 shadow-lg shadow-slate-200/40 border border-slate-50">
                                    <div className="flex justify-between items-center mb-4">
                                        <span className="text-xs font-black text-slate-400 uppercase tracking-widest">{macro.label}</span>
                                        <span className="text-[10px] font-bold text-slate-400">{macro.value} / {macro.goal}{macro.unit}</span>
                                    </div>
                                    <div className="relative h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                        <div
                                            className={`absolute top-0 left-0 h-full bg-${macro.color} rounded-full transition-all duration-1000`}
                                            style={{ width: `${Math.min(100, (macro.value || 0) / (macro.goal || 1) * 100)}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Sidebar: AI Insights */}
                    <div className="lg:col-span-4 space-y-6">
                        <div className="bg-slate-900 rounded-[3rem] p-8 text-white relative overflow-hidden shadow-2xl h-full">
                            <div className="absolute -top-12 -right-12 w-48 h-48 bg-primary rounded-full blur-[80px] opacity-20"></div>
                            <h3 className="text-2xl font-black font-headline mb-8 flex items-center gap-3">
                                <span className="p-2 bg-primary/20 rounded-xl">✨</span>
                                AI Insights
                            </h3>
                            <div className="space-y-4">
                                {insights?.map((insight, i) => (
                                    <InsightBadge key={i} insight={insight} />
                                ))}
                                {(!insights || insights.length === 0) && (
                                    <div className="text-center py-12">
                                        <div className="material-symbols-outlined text-4xl text-slate-700 mb-4 animate-pulse">psychology</div>
                                        <p className="text-slate-400 text-sm italic leading-relaxed">Analyzing your eating patterns...<br />Check back after your next meal log.</p>
                                    </div>
                                )}
                            </div>

                            <button className="w-full mt-8 py-4 bg-white/5 hover:bg-white/10 text-white rounded-2xl text-sm font-bold border border-white/10 transition-all">
                                View Full Analysis
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
