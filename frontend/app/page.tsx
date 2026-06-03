'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FiArrowRight, FiZap, FiShield, FiTrendingUp, FiCpu, FiWifi, FiBarChart2 } from 'react-icons/fi';

const features = [
    {
        icon: FiZap,
        title: 'AI-Powered Optimization',
        description: 'Machine learning algorithms automatically optimize network performance, channel allocation, and power settings',
    },
    {
        icon: FiShield,
        title: 'Enterprise Security',
        description: 'Advanced threat detection, rogue AP identification, and real-time security monitoring',
    },
    {
        icon: FiTrendingUp,
        title: 'Predictive Analytics',
        description: 'Predict failures before they occur with advanced ML models and prevent downtime',
    },
    {
        icon: FiWifi,
        title: 'Smart Load Balancing',
        description: 'Intelligent distribution of users across access points for optimal performance',
    },
    {
        icon: FiCpu,
        title: 'Edge Computing',
        description: 'Raspberry Pi gateway support and edge computing for low-latency operations',
    },
    {
        icon: FiBarChart2,
        title: 'Advanced Analytics',
        description: 'Comprehensive reporting, traffic forecasting, and capacity planning insights',
    },
];

const stats = [
    { number: '10,000+', label: 'Deployments' },
    { number: '99.99%', label: 'Uptime' },
    { number: '50+', label: 'Enterprise Customers' },
    { number: '24/7', label: 'Support' },
];

const testimonials = [
    {
        text: 'This system has transformed our network management. We went from manual configuration to fully automated AI-driven optimization.',
        author: 'Dr. James Wilson',
        role: 'CTO, Global University Network',
    },
    {
        text: 'The predictive analytics caught a potential network failure 48 hours before it would have occurred, saving us thousands in downtime.',
        author: 'Sarah Chen',
        role: 'Network Manager, Enterprise Corp',
    },
    {
        text: 'Best-in-class security features. The threat detection caught a rogue AP attempt within minutes.',
        author: 'Michael Rodriguez',
        role: 'Security Director, Government Agency',
    },
];

export default function Home() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: 'easeOut' },
        },
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-wap-dark via-slate-900 to-black">
            {/* Navigation */}
            <nav className="sticky top-0 z-50 glass-effect-dark backdrop-blur-lg border-b border-white/10">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-gradient-to-br from-wap-primary to-wap-secondary rounded-lg flex items-center justify-center">
                            <FiWifi className="text-white text-lg" />
                        </div>
                        <span className="gradient-text text-2xl font-bold">WAP System</span>
                    </div>
                    <div className="flex items-center gap-6">
                        <Link href="#features" className="text-white hover:text-wap-primary smooth-transition">
                            Features
                        </Link>
                        <Link href="#pricing" className="text-white hover:text-wap-primary smooth-transition">
                            Pricing
                        </Link>
                        <Link href="#about" className="text-white hover:text-wap-primary smooth-transition">
                            About
                        </Link>
                        <Link href="/auth/login" className="btn-primary">
                            Sign In
                        </Link>
                        <Link href="/auth/register" className="btn-outline">
                            Get Started
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative overflow-hidden py-20 lg:py-32">
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute -top-40 -right-40 w-80 h-80 bg-wap-primary/20 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-wap-secondary/20 rounded-full blur-3xl animate-pulse"></div>
                </div>

                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={containerVariants}
                    className="relative max-w-7xl mx-auto px-6 text-center"
                >
                    <motion.div variants={itemVariants} className="inline-block mb-6">
                        <span className="glass-effect px-4 py-2 text-wap-secondary text-sm font-semibold">
                            🚀 Revolutionizing Network Management
                        </span>
                    </motion.div>

                    <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold mb-6 gradient-text leading-tight">
                        AI-Powered Intelligent Wireless Access Point Management
                    </motion.h1>

                    <motion.p
                        variants={itemVariants}
                        className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed"
                    >
                        Enterprise-grade intelligent wireless network management platform with AI optimization, real-time monitoring, predictive analytics, and automated security controls.
                    </motion.p>

                    <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                        <Link href="/auth/register" className="btn-primary inline-flex items-center gap-2 justify-center">
                            Start Free Trial <FiArrowRight />
                        </Link>
                        <Link href="#features" className="btn-secondary inline-flex items-center gap-2 justify-center">
                            Watch Demo
                        </Link>
                    </motion.div>

                    <motion.div
                        variants={itemVariants}
                        className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
                    >
                        {stats.map((stat, idx) => (
                            <div key={idx} className="glass-effect p-6 rounded-xl">
                                <div className="text-3xl font-bold gradient-text mb-2">{stat.number}</div>
                                <div className="text-slate-400 text-sm">{stat.label}</div>
                            </div>
                        ))}
                    </motion.div>
                </motion.div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-20 lg:py-32 bg-gradient-to-b from-transparent to-black/50">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
                            Advanced Features
                        </h2>
                        <p className="text-xl text-slate-400">
                            Everything you need to manage your wireless infrastructure at scale
                        </p>
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={containerVariants}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {features.map((feature, idx) => {
                            const Icon = feature.icon;
                            return (
                                <motion.div
                                    key={idx}
                                    variants={itemVariants}
                                    className="group glass-effect p-8 rounded-xl hover:border-wap-primary/50 hover:shadow-2xl hover:shadow-wap-primary/20 smooth-transition cursor-pointer"
                                >
                                    <div className="w-16 h-16 bg-gradient-to-br from-wap-primary/30 to-wap-secondary/30 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 smooth-transition">
                                        <Icon className="text-2xl text-wap-secondary" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                                    <p className="text-slate-400">{feature.description}</p>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>
            </section>

            {/* Digital Twin Preview Section */}
            <section className="py-20 lg:py-32">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
                    >
                        <div>
                            <h2 className="text-4xl font-bold mb-6 gradient-text">
                                3D Digital Twin Network Visualization
                            </h2>
                            <p className="text-lg text-slate-300 mb-6">
                                Visualize your entire wireless infrastructure in real-time with our advanced 3D campus network mapping. Track access points, signal coverage, and device locations across buildings and floors.
                            </p>
                            <ul className="space-y-3">
                                {['Real-time coverage heatmaps', 'Device movement tracking', 'Signal strength visualization', 'Interactive building maps'].map((item, idx) => (
                                    <li key={idx} className="flex items-center gap-3 text-slate-300">
                                        <div className="w-2 h-2 bg-wap-primary rounded-full"></div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="glass-effect p-8 rounded-xl h-96 flex items-center justify-center">
                            <div className="text-center">
                                <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-wap-primary to-wap-secondary rounded-lg flex items-center justify-center">
                                    <FiCpu className="text-4xl text-white" />
                                </div>
                                <p className="text-slate-300">3D Visualization Preview</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="py-20 lg:py-32 bg-gradient-to-b from-transparent to-black/50">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
                            Trusted by Enterprise Customers
                        </h2>
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={containerVariants}
                        className="grid grid-cols-1 md:grid-cols-3 gap-8"
                    >
                        {testimonials.map((testimonial, idx) => (
                            <motion.div key={idx} variants={itemVariants} className="glass-effect p-8 rounded-xl">
                                <div className="flex items-center gap-1 mb-4">
                                    {[...Array(5)].map((_, i) => (
                                        <span key={i} className="text-wap-secondary">★</span>
                                    ))}
                                </div>
                                <p className="text-slate-300 mb-6 italic">"{testimonial.text}"</p>
                                <div>
                                    <p className="font-semibold">{testimonial.author}</p>
                                    <p className="text-slate-400 text-sm">{testimonial.role}</p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 lg:py-32">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto px-6 glass-effect-dark p-12 rounded-2xl text-center"
                >
                    <h2 className="text-4xl font-bold mb-6 gradient-text">
                        Ready to Transform Your Network?
                    </h2>
                    <p className="text-xl text-slate-300 mb-8">
                        Join thousands of enterprises using AI-powered network management
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/auth/register" className="btn-primary inline-flex items-center gap-2 justify-center">
                            Start Free 30-Day Trial <FiArrowRight />
                        </Link>
                        <Link href="#" className="btn-secondary inline-flex items-center gap-2 justify-center">
                            Schedule Demo
                        </Link>
                    </div>
                </motion.div>
            </section>

            {/* Footer */}
            <footer className="border-t border-white/10 glass-effect-dark">
                <div className="max-w-7xl mx-auto px-6 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-10 h-10 bg-gradient-to-br from-wap-primary to-wap-secondary rounded-lg flex items-center justify-center">
                                    <FiWifi className="text-white" />
                                </div>
                                <span className="font-bold gradient-text">WAP System</span>
                            </div>
                            <p className="text-slate-400 text-sm">Enterprise wireless management platform</p>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-4">Product</h4>
                            <ul className="space-y-2 text-slate-400 text-sm">
                                <li><Link href="#" className="hover:text-wap-primary smooth-transition">Features</Link></li>
                                <li><Link href="#" className="hover:text-wap-primary smooth-transition">Pricing</Link></li>
                                <li><Link href="#" className="hover:text-wap-primary smooth-transition">Security</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-4">Company</h4>
                            <ul className="space-y-2 text-slate-400 text-sm">
                                <li><Link href="#" className="hover:text-wap-primary smooth-transition">About</Link></li>
                                <li><Link href="#" className="hover:text-wap-primary smooth-transition">Blog</Link></li>
                                <li><Link href="#" className="hover:text-wap-primary smooth-transition">Careers</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-4">Legal</h4>
                            <ul className="space-y-2 text-slate-400 text-sm">
                                <li><Link href="#" className="hover:text-wap-primary smooth-transition">Privacy</Link></li>
                                <li><Link href="#" className="hover:text-wap-primary smooth-transition">Terms</Link></li>
                                <li><Link href="#" className="hover:text-wap-primary smooth-transition">Contact</Link></li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-white/10 pt-8 text-center text-slate-400 text-sm">
                        <p>&copy; 2024 WAP Management System. All rights reserved. Enterprise-Grade Network Management.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
