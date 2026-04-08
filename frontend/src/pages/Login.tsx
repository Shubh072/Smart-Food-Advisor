import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import client from '../api/client';
import { useAuthStore } from '../store/authStore';

export default function Login() {
    const [isRegister, setIsRegister] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [error, setError] = useState('');
    const setTokens = useAuthStore((state) => state.setTokens);
    const setUser = useAuthStore((state) => state.setUser);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        try {
            const endpoint = isRegister ? '/auth/register' : '/auth/login';
            const payload = isRegister ? { email, password, name } : { email, password };
            const { data } = await client.post(endpoint, payload);

            setTokens(data.access_token, data.refresh_token);
            setUser({ id: 'current', name: name || email.split('@')[0], email });
            navigate('/dashboard');
        } catch (err: any) {
            setError(err.response?.data?.detail || 'Authentication failed');
        }
    };

    return (
        <div className="min-h-screen bg-surface flex items-center justify-center p-6 font-body text-on-surface">
            <div className="max-w-md w-full bg-white rounded-[3rem] shadow-2xl shadow-slate-200/60 p-12 border border-slate-50 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl -mr-16 -mt-16"></div>

                <div className="text-center mb-10 relative z-10">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-white">
                            <span className="material-symbols-outlined font-black">vital_signs</span>
                        </div>
                        <span className="text-2xl font-black tracking-tight text-primary font-headline">Vitalis</span>
                    </div>
                    <h2 className="text-4xl font-black text-on-surface font-headline leading-tight">
                        {isRegister ? 'Begin Your Journey.' : 'Welcome Back.'}
                    </h2>
                    <p className="text-slate-500 mt-3 font-medium">Elevating your metabolic intelligence.</p>
                </div>

                {error && (
                    <div className="bg-red-50 border border-red-100 text-red-600 px-5 py-4 rounded-2xl text-xs font-bold mb-8 flex items-center gap-3">
                        <span className="material-symbols-outlined text-sm">error</span>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                    {isRegister && (
                        <div>
                            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-2">Full Name</label>
                            <input
                                type="text" required
                                value={name} onChange={(e) => setName(e.target.value)}
                                className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl focus:ring-2 focus:ring-primary outline-none transition-all placeholder:text-slate-300 text-sm"
                                placeholder="e.g. Shubh"
                            />
                        </div>
                    )}
                    <div>
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-2">Email Address</label>
                        <input
                            type="email" required
                            value={email} onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl focus:ring-2 focus:ring-primary outline-none transition-all placeholder:text-slate-300 text-sm"
                            placeholder="shubh@example.com"
                        />
                    </div>
                    <div>
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-2">Password</label>
                        <input
                            type="password" required
                            value={password} onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl focus:ring-2 focus:ring-primary outline-none transition-all placeholder:text-slate-300 text-sm"
                            placeholder="••••••••"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-primary text-white font-black py-5 rounded-2xl shadow-xl shadow-primary/30 transition-all hover:bg-on-primary-fixed-variant hover:-translate-y-0.5 active:translate-y-0 mt-6"
                    >
                        {isRegister ? 'Access Vitalis' : 'Ascend'}
                    </button>
                </form>

                <div className="text-center mt-10 pt-10 border-t border-surface-container relative z-10">
                    <button
                        onClick={() => setIsRegister(!isRegister)}
                        className="text-primary font-black text-sm hover:text-on-primary-fixed-variant transition-colors"
                    >
                        {isRegister ? 'Joined already? Sign In' : "New to the Lab? Request Access"}
                    </button>
                </div>
            </div>
        </div>
    );
}
