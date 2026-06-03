'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    ComposedChart,
    Bar,
} from 'recharts';
import { FiCpu, FiTrendingUp, FiZap, FiAlertCircle, FiCheckCircle } from 'react-icons/fi';
import apiClient from '@/lib/api-client';

export default function AIOpsDashboard() {
    const [predictions, setPredictions] = useState<any[]>([]);
    const [recommendations, setRecommendations] = useState<any[]>([]);

    useEffect(() => {
        const fetchAiData = async () => {
            try {
                // Mock default states for MVP
                setPredictions([
                    { time: '00:00', predicted: 245, actual: 240 },
                    { time: '04:00', predicted: 221, actual: 229 },
                    { time: '08:00', predicted: 229, actual: 200 },
                    { time: '12:00', predicted: 200, actual: 218 },
                    { time: '16:00', predicted: 250, actual: 250 },
                    { time: '20:00', predicted: 210, actual: 214 },
                ]);

                setRecommendations([
                    {
                        id: 1,
                        title: 'Optimize Channel on AP-04',
                        description: 'AI analysis detected interference on channel 6. Switch to channel 11 for 15% better performance.',
                        impact: 'High',
                        confidence: 92,
                        status: 'pending',
                        icon: FiZap,
                    },
                    {
                        id: 2,
                        title: 'Load Balance Users',
                        description: 'AP-02 is reaching capacity. Recommend migrating 12 devices to AP-03 for optimal performance.',
                        impact: 'High',
                        confidence: 88,
                        status: 'pending',
                        icon: FiTrendingUp,
                    },
                    {
                        id: 3,
                        title: 'Preventive Maintenance',
                        description: 'AP-07 hardware may fail within 72 hours. Schedule replacement to prevent network downtime.',
                        impact: 'Critical',
                        confidence: 85,
                        status: 'pending',
                        icon: FiAlertCircle,
                    },
                    {
                        id: 4,
                        title: 'Security Update Applied',
                        description: 'Firmware update applied to AP-01 to prevent new vulnerability.',
                        impact: 'Medium',
                        confidence: 100,
                        status: 'completed',
                        icon: FiCheckCircle,
                    },
                ]);

                const recRes = await apiClient.getRecommendations().catch(() => null);
                if (recRes?.data && recRes.data.data) {
                    setRecommendations(recRes.data.data.map((r: any, i: number) => ({
                        ...r,
                        icon: r.impact === 'Critical' ? FiAlertCircle : r.impact === 'High' ? FiZap : FiTrendingUp,
                        status: 'pending',
                    })));
                }

                const predRes = await apiClient.getFailurePredictions().catch(() => null);
                // Can integrate predRes when backend structure expands
            } catch (e) {
                console.error(e);
            }
        };
        fetchAiData();
    }, []);
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 },
        },
    };

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="space-y-6"
        >
            {/* Header */}
            <motion.div variants={itemVariants}>
                <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 glass-effect rounded-lg">
                        <FiCpu className="text-2xl text-purple-400" />
                    </div>
                    <h1 className="text-4xl font-bold gradient-text">AI Operations Center</h1>
                </div>
                <p className="text-slate-400">Machine learning-powered network optimization and predictive analytics</p>
            </motion.div>

            {/* AI Stats */}
            <motion.div
                variants={itemVariants}
                className="grid grid-cols-1 md:grid-cols-4 gap-6"
            >
                {[
                    { label: 'Predictions Made', value: '1,247', color: 'text-purple-400' },
                    { label: 'Accuracy Rate', value: '94.2%', color: 'text-green-400' },
                    { label: 'Failures Prevented', value: '23', color: 'text-blue-400' },
                    { label: 'Cost Savings', value: '$156K', color: 'text-orange-400' },
                ].map((stat, idx) => (
                    <div key={idx} className="glass-effect p-6 rounded-xl">
                        <p className="text-slate-400 text-sm mb-2">{stat.label}</p>
                        <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
                    </div>
                ))}
            </motion.div>

            {/* Predictions Chart */}
            <motion.div
                variants={itemVariants}
                className="glass-effect p-6 rounded-xl"
            >
                <h3 className="text-lg font-semibold mb-4">Traffic Prediction Accuracy</h3>
                <ResponsiveContainer width="100%" height={350}>
                    <ComposedChart data={predictions}>
                        <defs>
                            <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#A78BFA" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="#A78BFA" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                        <XAxis dataKey="time" stroke="#94a3b8" />
                        <YAxis stroke="#94a3b8" />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }}
                            labelStyle={{ color: '#f1f5f9' }}
                        />
                        <Legend />
                        <Line
                            type="monotone"
                            dataKey="predicted"
                            stroke="#A78BFA"
                            strokeWidth={2}
                            dot={{ fill: '#A78BFA' }}
                            name="AI Predicted"
                        />
                        <Line
                            type="monotone"
                            dataKey="actual"
                            stroke="#0066CC"
                            strokeWidth={2}
                            dot={{ fill: '#0066CC' }}
                            name="Actual"
                        />
                    </ComposedChart>
                </ResponsiveContainer>
            </motion.div>

            {/* AI Recommendations */}
            <motion.div
                variants={itemVariants}
                className="glass-effect p-6 rounded-xl"
            >
                <h3 className="text-lg font-semibold mb-4">AI Recommendations</h3>
                <div className="space-y-4">
                    {recommendations.map((rec, idx) => {
                        const Icon = rec.icon;
                        const impactColor = rec.impact === 'Critical' ? 'text-red-400' : rec.impact === 'High' ? 'text-orange-400' : 'text-yellow-400';
                        const statusBgColor = rec.status === 'completed' ? 'bg-green-500/20' : 'bg-blue-500/20';
                        const statusTextColor = rec.status === 'completed' ? 'text-green-400' : 'text-blue-400';

                        return (
                            <motion.div
                                key={idx}
                                whileHover={{ x: 4 }}
                                className="glass-effect p-4 rounded-lg hover:border-wap-primary/50 smooth-transition"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="p-3 glass-effect rounded-lg flex-shrink-0">
                                        <Icon className={`text-xl ${impactColor}`} />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-start justify-between mb-2">
                                            <div>
                                                <h4 className="font-semibold">{rec.title}</h4>
                                                <p className="text-slate-400 text-sm mt-1">{rec.description}</p>
                                            </div>
                                            <span className={`px-3 py-1 text-xs rounded-full font-semibold flex-shrink-0 ${statusBgColor} ${statusTextColor}`}>
                                                {rec.status === 'completed' ? 'Applied' : 'Pending'}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-6 text-xs">
                                            <div>
                                                <span className="text-slate-500">Impact: </span>
                                                <span className={impactColor}>{rec.impact}</span>
                                            </div>
                                            <div>
                                                <span className="text-slate-500">Confidence: </span>
                                                <span className="text-purple-400">{rec.confidence}%</span>
                                            </div>
                                            <button className="ml-auto px-3 py-1 glass-effect rounded text-xs hover:border-wap-primary/50">
                                                {rec.status === 'completed' ? 'View Details' : 'Implement'}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </motion.div>

            {/* Model Performance */}
            <motion.div
                variants={itemVariants}
                className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            >
                {[
                    { name: 'Failure Prediction', accuracy: 92, status: 'Active' },
                    { name: 'Traffic Forecasting', accuracy: 88, status: 'Active' },
                    { name: 'Anomaly Detection', accuracy: 95, status: 'Active' },
                ].map((model, idx) => (
                    <div key={idx} className="glass-effect p-6 rounded-xl">
                        <p className="text-slate-400 text-sm mb-4">{model.name}</p>
                        <div className="mb-4">
                            <div className="flex items-center justify-between mb-2">
                                <span className="font-semibold">Accuracy</span>
                                <span className="text-green-400">{model.accuracy}%</span>
                            </div>
                            <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                                <div
                                    style={{ width: `${model.accuracy}%` }}
                                    className="h-full bg-gradient-to-r from-green-500 to-green-400"
                                ></div>
                            </div>
                        </div>
                        <span className={`inline-block px-3 py-1 text-xs rounded-full ${model.status === 'Active' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                            }`}>
                            {model.status}
                        </span>
                    </div>
                ))}
            </motion.div>
        </motion.div>
    );
}
