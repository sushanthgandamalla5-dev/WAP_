'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
    LineChart,
    Line,
    AreaChart,
    Area,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from 'recharts';
import {
    FiWifi,
    FiUsers,
    FiActivity,
    FiTrendingUp,
    FiShield,
    FiAlertTriangle,
    FiArrowUp,
    FiArrowDown,
} from 'react-icons/fi';

import { useState, useEffect } from 'react';
import apiClient from '@/lib/api-client';

const COLORS = ['#FF6B35', '#00A3E0', '#0066CC', '#FFB800'];

const StatCard = ({
    icon: Icon,
    label,
    value,
    change,
    isPositive,
}: {
    icon: React.ReactNode;
    label: string;
    value: string | number;
    change: string;
    isPositive: boolean;
}) => (
    <motion.div
        whileHover={{ y: -4 }}
        className="glass-effect p-6 rounded-xl"
    >
        <div className="flex items-start justify-between">
            <div>
                <p className="text-slate-400 text-sm mb-2">{label}</p>
                <p className="text-3xl font-bold">{value}</p>
                <p className={`text-xs mt-2 flex items-center gap-1 ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                    {isPositive ? <FiArrowUp /> : <FiArrowDown />}
                    {change}
                </p>
            </div>
            <div className="p-3 glass-effect rounded-lg">
                {typeof Icon === 'string' ? Icon : Icon}
            </div>
        </div>
    </motion.div>
);

export default function DashboardPage() {
    const [networkMetrics, setNetworkMetrics] = useState<any[]>([]);
    const [apUtilization, setApUtilization] = useState<any[]>([]);
    const [threatDistribution, setThreatDistribution] = useState<any[]>([]);
    const [stats, setStats] = useState({
        totalClients: 0,
        activeAps: 0,
        throughput: 0,
        threats: 0
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Since this is MVP, we use the mock backend or fallback to initial state
                const metricsRes = await apiClient.getNetworkMetrics().catch(() => null);
                const apsRes = await apiClient.getAccessPoints().catch(() => null);
                const threatsRes = await apiClient.getSecurityThreats().catch(() => null);

                // Mock time series data since the backend doesn't return full history yet
                setNetworkMetrics([
                    { time: '00:00', throughput: 450, clients: 345, latency: 12 },
                    { time: '04:00', throughput: 320, clients: 280, latency: 15 },
                    { time: '08:00', throughput: 780, clients: 650, latency: 8 },
                    { time: '12:00', throughput: 920, clients: 890, latency: 6 },
                    { time: '16:00', throughput: 850, clients: 750, latency: 7 },
                    { time: '20:00', throughput: 600, clients: 500, latency: 10 },
                    { time: '24:00', throughput: 350, clients: 220, latency: 14 },
                ]);

                setApUtilization([
                    { name: 'AP-001', utilization: 85 },
                    { name: 'AP-002', utilization: 72 },
                    { name: 'AP-003', utilization: 68 },
                    { name: 'AP-004', utilization: 92 },
                    { name: 'AP-005', utilization: 55 },
                ]);

                setThreatDistribution([
                    { name: 'Intrusion', value: 35 },
                    { name: 'DDoS', value: 25 },
                    { name: 'Rogue AP', value: 20 },
                    { name: 'Other', value: 20 },
                ]);

                if (metricsRes?.data) {
                    setStats(prev => ({
                        ...prev,
                        totalClients: metricsRes.data.total_clients || 8847,
                        activeAps: metricsRes.data.active_aps || 128,
                        throughput: metricsRes.data.total_throughput_mbps || 650
                    }));
                }
                if (threatsRes?.data) {
                    setStats(prev => ({
                        ...prev,
                        threats: threatsRes.data.length || 3
                    }));
                }
            } catch (e) {
                console.error(e);
            }
        };
        fetchData();
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.1,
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
            {/* Page Header */}
            <motion.div variants={itemVariants}>
                <h1 className="text-4xl font-bold gradient-text mb-2">Dashboard</h1>
                <p className="text-slate-400">Welcome back! Here's your network overview.</p>
            </motion.div>

            {/* Stats Grid */}
            <motion.div
                variants={itemVariants}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
                <StatCard
                    icon={<FiWifi className="text-2xl text-wap-primary" />}
                    label="Connected APs"
                    value={`${stats.activeAps}/150`}
                    change="2 offline"
                    isPositive={false}
                />
                <StatCard
                    icon={<FiUsers className="text-2xl text-wap-secondary" />}
                    label="Connected Devices"
                    value={stats.totalClients.toLocaleString()}
                    change="+12% today"
                    isPositive={true}
                />
                <StatCard
                    icon={<FiActivity className="text-2xl text-green-400" />}
                    label="Avg Throughput"
                    value={`${stats.throughput} Mbps`}
                    change="+8% vs yesterday"
                    isPositive={true}
                />
                <StatCard
                    icon={<FiShield className="text-2xl text-red-400" />}
                    label="Active Threats"
                    value={stats.threats}
                    change="2 mitigated"
                    isPositive={true}
                />
            </motion.div>

            {/* Charts Row 1 */}
            <motion.div
                variants={itemVariants}
                className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            >
                {/* Network Performance Chart */}
                <motion.div
                    variants={itemVariants}
                    className="lg:col-span-2 glass-effect p-6 rounded-xl"
                >
                    <h3 className="text-lg font-semibold mb-4">Network Performance (24h)</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <AreaChart data={networkMetrics}>
                            <defs>
                                <linearGradient id="colorThroughput" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#0066CC" stopOpacity={0.8} />
                                    <stop offset="95%" stopColor="#0066CC" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                            <XAxis dataKey="time" stroke="#94a3b8" />
                            <YAxis stroke="#94a3b8" />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }}
                                labelStyle={{ color: '#f1f5f9' }}
                            />
                            <Area
                                type="monotone"
                                dataKey="throughput"
                                stroke="#0066CC"
                                fillOpacity={1}
                                fill="url(#colorThroughput)"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </motion.div>

                {/* Real-time Status */}
                <motion.div
                    variants={itemVariants}
                    className="glass-effect p-6 rounded-xl"
                >
                    <h3 className="text-lg font-semibold mb-4">System Status</h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <span className="text-slate-400">APs Online</span>
                            <span className="text-green-400 font-semibold">{stats.activeAps}</span>
                        </div>
                        <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                            <div className="h-full w-[85%] bg-gradient-to-r from-green-500 to-green-400"></div>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-slate-400">Avg Latency</span>
                            <span className="text-blue-400 font-semibold">8.5ms</span>
                        </div>
                        <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                            <div className="h-full w-[42%] bg-gradient-to-r from-blue-500 to-blue-400"></div>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-slate-400">Security Score</span>
                            <span className="text-purple-400 font-semibold">94/100</span>
                        </div>
                        <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                            <div className="h-full w-[94%] bg-gradient-to-r from-purple-500 to-purple-400"></div>
                        </div>
                    </div>
                </motion.div>
            </motion.div>

            {/* Charts Row 2 */}
            <motion.div
                variants={itemVariants}
                className="grid grid-cols-1 lg:grid-cols-2 gap-6"
            >
                {/* AP Utilization */}
                <motion.div
                    variants={itemVariants}
                    className="glass-effect p-6 rounded-xl"
                >
                    <h3 className="text-lg font-semibold mb-4">AP Utilization</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={apUtilization}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                            <XAxis dataKey="name" stroke="#94a3b8" />
                            <YAxis stroke="#94a3b8" />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }}
                                labelStyle={{ color: '#f1f5f9' }}
                            />
                            <Bar dataKey="utilization" fill="#0066CC" radius={[8, 8, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </motion.div>

                {/* Threat Distribution */}
                <motion.div
                    variants={itemVariants}
                    className="glass-effect p-6 rounded-xl"
                >
                    <h3 className="text-lg font-semibold mb-4">Security Threats (30 Days)</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={threatDistribution}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                outerRadius={100}
                                fill="#8884d8"
                                dataKey="value"
                            >
                                {threatDistribution.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }}
                                labelStyle={{ color: '#f1f5f9' }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </motion.div>
            </motion.div>

            {/* Alerts Section */}
            <motion.div
                variants={itemVariants}
                className="glass-effect p-6 rounded-xl"
            >
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold">Recent Alerts</h3>
                    <button className="text-wap-primary hover:text-wap-secondary smooth-transition text-sm">
                        View All
                    </button>
                </div>
                <div className="space-y-3">
                    {[
                        { severity: 'critical', message: 'High traffic detected on AP-04', time: '2 mins ago' },
                        { severity: 'high', message: 'Rogue AP detected in Building B', time: '15 mins ago' },
                        { severity: 'medium', message: 'Channel interference on 2.4GHz', time: '1 hour ago' },
                    ].map((alert, idx) => (
                        <div key={idx} className="flex items-center gap-4 p-4 bg-slate-800/30 rounded-lg">
                            <div
                                className={`w-2 h-2 rounded-full ${alert.severity === 'critical'
                                        ? 'bg-red-500'
                                        : alert.severity === 'high'
                                            ? 'bg-orange-500'
                                            : 'bg-yellow-500'
                                    }`}
                            ></div>
                            <div className="flex-1">
                                <p className="text-sm font-medium">{alert.message}</p>
                                <p className="text-xs text-slate-500">{alert.time}</p>
                            </div>
                            <button className="px-3 py-1 text-xs glass-effect rounded hover:border-wap-primary/50">
                                Review
                            </button>
                        </div>
                    ))}
                </div>
            </motion.div>
        </motion.div>
    );
}
