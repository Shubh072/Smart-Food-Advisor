import { useQuery } from '@tanstack/react-query';
import client from '../api/client';
import Layout from '../components/Layout';
import type { Insight } from '../types';
import InsightBadge from '../components/InsightBadge';

export default function Insights() {
    const { data: insights, isLoading } = useQuery<Insight[]>({
        queryKey: ['insights'],
        queryFn: async () => {
            const { data } = await client.get('/insights');
            return data;
        },
    });

    return (
        <Layout>
            <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in duration-700">
                <div className="bg-slate-900 rounded-[3.5rem] p-16 text-white relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary rounded-full blur-[150px] opacity-20 -mr-64 -mt-32"></div>
                    <h1 className="text-6xl font-black font-headline mb-6 relative z-10 leading-tight">Deep Health <br /><span className="text-primary italic underline decoration-primary/30 underline-offset-8">Insights.</span></h1>
                    <p className="text-slate-400 text-xl relative z-10 max-w-xl font-medium leading-relaxed">Historical patterns and nutritional red flags identified by the Vitalis AI Core.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {isLoading ? (
                        <div className="col-span-2 py-32 text-center text-slate-400 animate-pulse font-black uppercase tracking-[0.2em] italic">Scanning nutritional markers...</div>
                    ) : !insights || insights.length === 0 ? (
                        <div className="col-span-2 text-center py-32 bg-white rounded-[3rem] border-2 border-dashed border-slate-100 italic text-slate-400">
                            No patterns detected yet. Continue logging your meals to train the AI!
                        </div>
                    ) : (
                        insights.map((insight, i) => (
                            <div key={i} className="group hover:-translate-y-1 transition-all duration-300">
                                <InsightBadge insight={insight} />
                            </div>
                        ))
                    )}
                </div>

                <div className="bg-primary/5 rounded-[3rem] p-12 border border-primary/10">
                    <div className="flex flex-col lg:flex-row items-center gap-12">
                        <div className="flex-1">
                            <h2 className="font-headline text-3xl font-black mb-4">Precision Intelligence.</h2>
                            <p className="text-on-surface-variant leading-relaxed mb-8">
                                Vitalis doesn't just track numbers. We analyze your circadian rhythm, gut health history, and physical output to suggest adjustments that are the <span className="text-primary font-black italic">exact right move</span> for this specific moment.
                            </p>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="flex items-start gap-3">
                                    <span className="material-symbols-outlined text-primary font-bold">query_stats</span>
                                    <div>
                                        <div className="font-black text-sm">Data Driven</div>
                                        <p className="text-[10px] text-slate-500 font-bold uppercase">Multi-source Sync</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <span className="material-symbols-outlined text-secondary font-bold">verified_user</span>
                                    <div>
                                        <div className="font-black text-sm">Bio-Available</div>
                                        <p className="text-[10px] text-slate-500 font-bold uppercase">Nutrient Focused</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="w-full lg:w-1/3 bg-white p-8 rounded-[2.5rem] shadow-xl shadow-primary/5 relative overflow-hidden group">
                            <div className="absolute -top-12 -left-12 w-32 h-32 bg-secondary/5 rounded-full blur-2xl group-hover:bg-secondary/10 transition-colors"></div>
                            <h4 className="font-black text-sm mb-6 flex items-center gap-2 relative z-10">
                                <span className="material-symbols-outlined text-primary">timeline</span>
                                Global Trends
                            </h4>
                            <div className="space-y-6 relative z-10">
                                {[
                                    { label: 'Energy Consistency', val: '82%', color: 'primary' },
                                    { label: 'Sleep Quality Correlation', val: 'Low', color: 'secondary' },
                                ].map(item => (
                                    <div key={item.label} className="flex justify-between items-center bg-surface-container-lowest p-3 rounded-xl">
                                        <span className="text-[10px] font-black uppercase tracking-tighter text-slate-400">{item.label}</span>
                                        <span className={`text-xs font-black text-${item.color}`}>{item.val}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
