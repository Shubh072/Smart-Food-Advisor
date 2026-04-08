import type { ReactNode } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export default function Layout({ children }: { children: ReactNode }) {
    const { logout, user } = useAuthStore();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navItems = [
        { name: 'Dashboard', path: '/dashboard', icon: 'dashboard' },
        { name: 'Food Log', path: '/food-log', icon: 'restaurant' },
        { name: 'AI Advisor', path: '/recommendations', icon: 'psychology_alt', filled: true },
        { name: 'Insights', path: '/insights', icon: 'analytics' },
    ];

    return (
        <div className="min-h-screen bg-surface font-body text-on-surface">
            {/* Top Bar for Mobile/General */}
            <header className="fixed top-0 w-full z-50 bg-surface-container/80 backdrop-blur-md transition-all flex justify-between items-center px-4 md:px-8 h-16 border-b border-surface-container-high hidden lg:flex">
                <div className="flex items-center gap-12 max-w-screen-2xl mx-auto w-full">
                    <div className="text-2xl font-black tracking-tight text-primary font-headline">Vitalis</div>
                    <div className="flex-1"></div>
                    <div className="flex items-center gap-4">
                        <button className="p-2 hover:bg-surface-container-high transition-colors rounded-full text-slate-600">
                            <span className="material-symbols-outlined">notifications</span>
                        </button>
                        <div className="flex items-center gap-3 pl-4 border-l border-surface-container-high">
                            <div className="text-right hidden sm:block">
                                <div className="text-sm font-bold text-on-surface">{user?.name}</div>
                                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Premium Member</div>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="w-10 h-10 rounded-full overflow-hidden bg-surface-container-highest hover:ring-2 hover:ring-primary transition-all group"
                            >
                                <img
                                    className="w-full h-full object-cover group-hover:opacity-50 transition-opacity"
                                    src="https://ui-avatars.com/api/?name=User&background=0D8ABC&color=fff"
                                    alt="Profile"
                                />
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Sidebar Navigation */}
            <aside className="hidden lg:flex flex-col h-screen w-72 fixed left-0 top-0 bg-white shadow-[32px_0_32px_-4px_rgba(25,28,30,0.06)] py-6 px-4 z-40">
                <div className="flex items-center gap-3 px-4 mb-10">
                    <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white">
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>vital_signs</span>
                    </div>
                    <div>
                        <div className="font-headline text-2xl font-black text-primary">Vitalis</div>
                        <div className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">The Living Lab</div>
                    </div>
                </div>

                <nav className="flex-1 space-y-2">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${location.pathname === item.path
                                ? 'bg-primary-container/20 text-primary font-bold shadow-sm'
                                : 'text-slate-500 hover:bg-surface-container-low hover:text-primary'
                                }`}
                        >
                            <span
                                className="material-symbols-outlined"
                                style={item.filled || location.pathname === item.path ? { fontVariationSettings: "'FILL' 1" } : {}}
                            >
                                {item.icon}
                            </span>
                            <span className="font-medium text-sm">{item.name}</span>
                        </Link>
                    ))}
                </nav>

                <div className="mt-4 px-4">
                    <button
                        onClick={() => navigate('/food-log')}
                        className="w-full py-4 px-6 bg-primary text-white rounded-2xl font-black flex items-center justify-center gap-2 shadow-xl shadow-primary/30 hover:bg-on-primary-fixed-variant transition-all hover:-translate-y-0.5 active:translate-y-0"
                    >
                        <span className="material-symbols-outlined">add</span>
                        Log Meal
                    </button>
                </div>

                <div className="mt-auto space-y-1">
                    <button className="w-full flex items-center gap-3 text-slate-500 px-4 py-2 hover:bg-surface-container-low rounded-xl transition-all text-sm">
                        <span className="material-symbols-outlined">help</span> Support
                    </button>
                    <button onClick={handleLogout} className="w-full flex items-center gap-3 text-red-500 px-4 py-2 hover:bg-red-50 rounded-xl transition-all text-sm">
                        <span className="material-symbols-outlined">logout</span> Logout
                    </button>
                </div>
            </aside>

            {/* Mobile Bottom Navigation */}
            <nav className="lg:hidden fixed bottom-0 left-0 w-full bg-white px-6 py-3 flex justify-between items-center z-50 shadow-[0_-8px_24px_rgba(0,0,0,0.05)] border-t border-surface-container">
                {navItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`flex flex-col items-center gap-1 ${location.pathname === item.path ? 'text-primary' : 'text-slate-400'
                            }`}
                    >
                        <span
                            className="material-symbols-outlined"
                            style={location.pathname === item.path ? { fontVariationSettings: "'FILL' 1" } : {}}
                        >
                            {item.icon}
                        </span>
                        <span className="text-[10px] font-bold">{item.name.replace(' Advisor', '').replace('AI ', '')}</span>
                    </Link>
                ))}
            </nav>

            {/* Main Content Area */}
            <main className="lg:pl-72 pt-4 lg:pt-20 pb-24 lg:pb-12 px-6 lg:px-12 min-h-screen">
                <div className="max-w-screen-2xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}
