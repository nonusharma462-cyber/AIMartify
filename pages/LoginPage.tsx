

import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AppContext';
import AnimatedBackground from '../components/AnimatedBackground'; // Import the animated background

const LoginPage: React.FC = () => {
    const [email, setEmail] = useState('admin@medisphere.com');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const [error, setError] = useState('');
    const { login, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/admin/dashboard');
        }
    }, [isAuthenticated, navigate]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        
        const success = login(password);
        if (success) {
            navigate('/admin/dashboard');
        } else {
            setError('Invalid credentials. Please try again.');
        }
    };

    return (
        <div className="relative flex items-center justify-center min-h-screen w-full bg-gradient-to-br from-[#c7f0f7] to-[#e0f8fa] py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
            <AnimatedBackground />
            <div className="relative z-10 max-w-md w-full space-y-8 group">
                <div className="bg-white/20 backdrop-blur-xl p-8 sm:p-10 rounded-3xl shadow-2xl border border-white/30 transition-all duration-300 group-focus-within:shadow-[0_0_20px_rgba(76,175,80,0.4)] group-focus-within:border-primary/50">
                    <div>
                        <h2 className="mt-6 text-center text-3xl font-extrabold text-accent font-poppins">
                            Admin Secure Login
                        </h2>
                        <p className="mt-2 text-center text-sm text-gray-600">
                          Welcome back to AIMartify
                        </p>
                    </div>
                    <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="email-address" className="sr-only">Email address</label>
                                <input
                                    id="email-address"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="appearance-none relative block w-full px-4 py-3 border border-gray-300 bg-white/50 placeholder-gray-500 text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary sm:text-sm transition"
                                    placeholder="Email address"
                                />
                            </div>
                            <div>
                                <label htmlFor="password-input" className="sr-only">Password</label>
                                <input
                                    id="password-input"
                                    name="password"
                                    type="password"
                                    autoComplete="current-password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="appearance-none relative block w-full px-4 py-3 border border-gray-300 bg-white/50 placeholder-gray-500 text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary sm:text-sm transition"
                                    placeholder="Password"
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <input
                                    id="remember-me"
                                    name="remember-me"
                                    type="checkbox"
                                    checked={rememberMe}
                                    onChange={(e) => setRememberMe(e.target.checked)}
                                    className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                                />
                                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-800">
                                    Remember me
                                </label>
                            </div>

                            <div className="text-sm">
                                <Link to="#" className="font-medium text-primary hover:text-teal-700">
                                    Forgot password?
                                </Link>
                            </div>
                        </div>

                        {error && <p className="text-center text-red-600 text-sm bg-red-100 p-3 rounded-lg">{error}</p>}

                        <div>
                            <button
                                type="submit"
                                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-base font-medium rounded-xl text-white bg-primary hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-transform transform hover:scale-105"
                            >
                                Access Dashboard
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;