'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiLock, FiArrowRight, FiNetwork, FiCheck } from 'react-icons/fi';

export default function RegisterPage() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: '',
        organization: '',
    });
    const [agreeTerms, setAgreeTerms] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // API call would go here
        setTimeout(() => setLoading(false), 1000);
    };

    const passwordsMatch = formData.password && formData.confirmPassword && formData.password === formData.confirmPassword;
    const isFormValid = formData.firstName && formData.email && formData.password && agreeTerms && passwordsMatch;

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
                    <h1 className="text-2xl font-bold gradient-text mb-2">Create Account</h1>
                    <p className="text-slate-400 text-center text-sm">Join thousands of enterprises using WAP System</p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Name Fields */}
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="block text-sm font-medium mb-2">First Name</label>
                            <div className="relative">
                                <FiUser className="absolute left-3 top-3 text-slate-500" />
                                <input
                                    type="text"
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    placeholder="John"
                                    className="w-full pl-10 bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-wap-primary focus:ring-2 focus:ring-wap-primary/20 smooth-transition text-sm"
                                    required
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2">Last Name</label>
                            <input
                                type="text"
                                name="lastName"
                                value={formData.lastName}
                                onChange={handleChange}
                                placeholder="Doe"
                                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-wap-primary focus:ring-2 focus:ring-wap-primary/20 smooth-transition text-sm"
                            />
                        </div>
                    </div>

                    {/* Email Input */}
                    <div>
                        <label className="block text-sm font-medium mb-2">Email Address</label>
                        <div className="relative">
                            <FiMail className="absolute left-3 top-3 text-slate-500" />
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="admin@company.com"
                                className="w-full pl-10 bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-wap-primary focus:ring-2 focus:ring-wap-primary/20 smooth-transition text-sm"
                                required
                            />
                        </div>
                    </div>

                    {/* Organization */}
                    <div>
                        <label className="block text-sm font-medium mb-2">Organization</label>
                        <input
                            type="text"
                            name="organization"
                            value={formData.organization}
                            onChange={handleChange}
                            placeholder="Your Company Name"
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-wap-primary focus:ring-2 focus:ring-wap-primary/20 smooth-transition text-sm"
                        />
                    </div>

                    {/* Password Input */}
                    <div>
                        <label className="block text-sm font-medium mb-2">Password</label>
                        <div className="relative">
                            <FiLock className="absolute left-3 top-3 text-slate-500" />
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="••••••••"
                                className="w-full pl-10 bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-wap-primary focus:ring-2 focus:ring-wap-primary/20 smooth-transition text-sm"
                                required
                            />
                        </div>
                        <p className="text-xs text-slate-400 mt-1">At least 8 characters with uppercase, lowercase, and numbers</p>
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <label className="block text-sm font-medium mb-2">Confirm Password</label>
                        <div className="relative">
                            <FiLock className="absolute left-3 top-3 text-slate-500" />
                            <input
                                type="password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder="••••••••"
                                className={`w-full pl-10 bg-slate-800 border rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 smooth-transition text-sm ${formData.confirmPassword && !passwordsMatch
                                        ? 'border-red-500 focus:border-red-500'
                                        : 'border-slate-700 focus:border-wap-primary focus:ring-wap-primary/20'
                                    }`}
                                required
                            />
                            {passwordsMatch && (
                                <FiCheck className="absolute right-3 top-3 text-green-500" />
                            )}
                        </div>
                    </div>

                    {/* Terms and Conditions */}
                    <label className="flex items-start gap-2 cursor-pointer mt-6">
                        <input
                            type="checkbox"
                            checked={agreeTerms}
                            onChange={(e) => setAgreeTerms(e.target.checked)}
                            className="w-4 h-4 mt-1 rounded bg-slate-700 border border-slate-600 text-wap-primary focus:ring-2 focus:ring-wap-primary/20"
                        />
                        <span className="text-xs text-slate-400">
                            I agree to the{' '}
                            <Link href="/terms" className="text-wap-primary hover:underline">
                                Terms of Service
                            </Link>{' '}
                            and{' '}
                            <Link href="/privacy" className="text-wap-primary hover:underline">
                                Privacy Policy
                            </Link>
                        </span>
                    </label>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={!isFormValid || loading}
                        className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 mt-6"
                    >
                        {loading ? 'Creating Account...' : 'Create Account'} <FiArrowRight />
                    </button>
                </form>

                {/* Sign In Link */}
                <div className="mt-6 text-center">
                    <p className="text-slate-400 text-sm">
                        Already have an account?{' '}
                        <Link href="/auth/login" className="text-wap-primary hover:text-wap-secondary smooth-transition font-semibold">
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>

            {/* Features */}
            <div className="mt-6 grid grid-cols-3 gap-3">
                <div className="glass-effect p-3 rounded-lg text-center">
                    <p className="text-xs text-slate-400">🔒 Enterprise Security</p>
                </div>
                <div className="glass-effect p-3 rounded-lg text-center">
                    <p className="text-xs text-slate-400">⚡ AI Powered</p>
                </div>
                <div className="glass-effect p-3 rounded-lg text-center">
                    <p className="text-xs text-slate-400">📊 Real-Time</p>
                </div>
            </div>
        </motion.div>
    );
}
