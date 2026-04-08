import { Link } from 'react-router-dom';

export default function Landing() {
    return (
        <div className="min-h-screen bg-surface font-body text-on-surface overflow-hidden">
            {/* Nav */}
            <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-8 h-20">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white">
                        <span className="material-symbols-outlined font-black">vital_signs</span>
                    </div>
                    <div className="text-2xl font-black tracking-tight text-primary font-headline">Vitalis</div>
                </div>
                <Link
                    to="/login"
                    className="bg-primary/10 text-primary hover:bg-primary hover:text-white px-6 py-2.5 rounded-xl font-black text-sm transition-all"
                >
                    Sign In
                </Link>
            </nav>

            <main className="relative isolate pt-24">
                {/* Background Shapes */}
                <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
                    <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-primary to-secondary opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"></div>
                </div>

                <div className="py-24 sm:py-32 lg:pb-40">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="mx-auto max-w-3xl text-center">
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-xs font-black uppercase tracking-widest mb-8 animate-in fade-in slide-in-from-top-4 duration-1000">
                                <span className="material-symbols-outlined text-sm font-black">bolt</span>
                                AI-Powered Nutrition Intelligence
                            </div>
                            <h1 className="text-5xl font-black font-headline tracking-tight text-on-surface sm:text-8xl mb-8 leading-[1.05]">
                                Precision Fueling. <br />
                                <span className="italic underline decoration-primary/30 underline-offset-8">Elevated Life.</span>
                            </h1>
                            <p className="mt-8 text-xl leading-relaxed text-slate-500 max-w-2xl mx-auto font-medium">
                                Vitalis uses circadian intelligence and predictive AI to suggest the perfect meal for your unique metabolic state.
                            </p>
                            <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6">
                                <Link
                                    to="/login"
                                    className="w-full sm:w-auto rounded-2xl bg-primary px-12 py-5 text-lg font-black text-white shadow-2xl shadow-primary/30 hover:bg-on-primary-fixed-variant transition-all hover:-translate-y-1 active:scale-95"
                                >
                                    Start Your Transformation
                                </Link>
                                <button className="flex items-center gap-3 text-lg font-black text-on-surface hover:text-primary transition-colors group">
                                    See how it works
                                    <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                                </button>
                            </div>
                        </div>

                        {/* Preview Section */}
                        <div className="mt-24 relative lg:mt-32">
                            <div className="glass-ai rounded-[3rem] p-4 p-8 ring-1 ring-white/20 ai-glow overflow-hidden">
                                <div className="bg-slate-900 rounded-[2rem] aspect-[16/8] flex flex-col items-center justify-center p-12 text-center relative overflow-hidden">
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary rounded-full blur-[150px] opacity-20"></div>
                                    <h3 className="text-white text-3xl font-black font-headline mb-4 relative z-10 italic">"The Future of Nutritional Performance."</h3>
                                    <p className="text-slate-400 max-w-xl mx-auto text-lg relative z-10 font-medium italic leading-relaxed">
                                        "Finally, an app that doesn't just count calories, but actually tells me WHAT to eat and WHEN for peak energy."
                                    </p>
                                    <div className="mt-12 flex gap-4 relative z-10">
                                        <div className="h-1.5 w-16 bg-primary rounded-full"></div>
                                        <div className="h-1.5 w-1.5 bg-slate-700 rounded-full"></div>
                                        <div className="h-1.5 w-1.5 bg-slate-700 rounded-full"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
