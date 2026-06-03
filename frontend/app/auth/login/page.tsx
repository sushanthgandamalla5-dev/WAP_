'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiMail, FiLock, FiArrowRight, FiNetwork } from 'react-icons/fi';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // API call would go here
        setTimeout(() => setLoading(false), 1000);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full"
        >
            <div className="glass-effect-dark p-8 rounded-2xl">
                {/* Logo and Title */}
                <div className="flex flex-col items-center mb-8">
                    <div className="w-14 h-14 bg-gradient-to-br from-wap-primary to-wap-secondary rounded-lg flex items-center justify-center mb-4">
                        <FiNetwork className="text-white text-2xl" />
                    </div>
                    <h1 className="text-2xl font-bold gradient-text mb-2">WAP System</h1>
                    <p className="text-slate-400 text-center">Sign in to your account</p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Email Input */}
                    <div>
                        <label className="block text-sm font-medium mb-2">Email Address</label>
                        <div className="relative">
                            <FiMail className="absolute left-3 top-3 text-slate-500" />
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="admin@company.com"
                                className="w-full pl-10 bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-wap-primary focus:ring-2 focus:ring-wap-primary/20 smooth-transition"
                                required
                            />
                        </div>
                    </div>

                    {/* Password Input */}
                    <div>
                        <label className="block text-sm font-medium mb-2">Password</label>
                        <div className="relative">
                            <FiLock className="absolute left-3 top-3 text-slate-500" />
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full pl-10 bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-wap-primary focus:ring-2 focus:ring-wap-primary/20 smooth-transition"
                                required
                            />
                        </div>
                    </div>

                    {/* Remember Me & Forgot Password */}
                    <div className="flex items-center justify-between">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                                className="w-4 h-4 rounded bg-slate-700 border border-slate-600 text-wap-primary focus:ring-2 focus:ring-wap-primary/20"
                            />
                            <span className="text-sm text-slate-400">Remember me</span>
                        </label>
                        <Link href="/auth/forgot-password" className="text-sm text-wap-primary hover:text-wap-secondary smooth-transition">
                            Forgot password?
                        </Link>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                        {loading ? 'Signing in...' : 'Sign In'} <FiArrowRight />
                    </button>
                </form>

                {/* Demo Credentials */}
                <div className="mt-6 p-4 bg-slate-800/50 border border-slate-700 rounded-lg">
                    <p className="text-xs text-slate-400 mb-2">Demo Credentials:</p>
                    <p className="text-xs text-slate-300"><strong>Admin:</strong> admin@wap.local / password123</p>
                    <p className="text-xs text-slate-300"><strong>User:</strong> user@wap.local / password123</p>
                </div>

                {/* Sign Up Link */}
                <div className="mt-6 text-center">
                    <p className="text-slate-400">
                        Don't have an account?{' '}
                        <Link href="/auth/register" className="text-wap-primary hover:text-wap-secondary smooth-transition font-semibold">
                            Sign up
                        </Link>
                    </p>
                </div>

                {/* OAuth Section */}
                <div className="mt-6 pt-6 border-t border-slate-700">
                    <p className="text-xs text-slate-400 text-center mb-4">Or continue with</p>
                    <div className="flex gap-3">
                        <button className="flex-1 py-2 glass-effect rounded-lg hover:border-wap-primary/50 smooth-transition text-sm font-semibold">
                            Google
                        </button>
                        <button className="flex-1 py-2 glass-effect rounded-lg hover:border-wap-primary/50 smooth-transition text-sm font-semibold">
                            Microsoft
                        </button>
                        <button className="flex-1 py-2 glass-effect rounded-lg hover:border-wap-primary/50 smooth-transition text-sm font-semibold">
                            SSO
                        </button>
                    </div>
                </div>
            </div>

            {/* Security Notice */}
            <p className="text-center text-xs text-slate-500 mt-6">
                This is a secure, enterprise-grade application. All data is encrypted in transit and at rest.
            </p>
        </motion.div>
    );
}
