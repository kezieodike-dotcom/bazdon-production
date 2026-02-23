
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../context/StoreContext';

const Auth: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { login } = useStore();

    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const returnUrl = (location.state as any)?.returnUrl || '/';

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (email && password) {
            const success = await login(email, password, isLogin);
            if (success) {
                navigate(returnUrl);
            } else {
                setError('Invalid credentials or registration failed.');
            }
        }
    };

    return (
        <div className="pt-40 pb-20 px-6 max-w-md mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-slate-900 px-8 py-10 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-2xl"
            >
                <div className="text-center mb-10">
                    <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mx-auto mb-4">
                        <span className="text-white font-bold text-xl">B</span>
                    </div>
                    <h1 className="text-2xl font-bold dark:text-white">
                        {isLogin ? 'Welcome Back' : 'Create Account'}
                    </h1>
                    <p className="text-sm text-slate-500 mt-2">
                        {isLogin ? 'Log in to manage your orders' : 'Join BAZDON to start your project'}
                    </p>
                </div>

                {error && <div className="mb-4 text-red-500 text-sm font-bold text-center">{error}</div>}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Email Address</label>
                        <input
                            type="email"
                            required
                            placeholder="e.g. name@company.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Password</label>
                        <input
                            type="password"
                            required
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-4 bg-primary text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-primary/30 mt-6"
                    >
                        {isLogin ? 'Log In' : 'Register'}
                    </button>
                </form>

                <div className="mt-8 text-center">
                    <button
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-sm text-primary font-semibold hover:underline"
                    >
                        {isLogin ? "Don't have an account? Register" : "Already have an account? Log in"}
                    </button>
                </div>
            </motion.div >
        </div >
    );
};

export default Auth;
