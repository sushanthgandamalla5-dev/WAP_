'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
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
import { FiShield, FiAlertTriangle, FiZap, FiLock, FiX } from 'react-icons/fi';

const threatData = [
    { name: 'Mon', intrusions: 5, ddos: 2, rogue: 1 },
    { name: 'Tue', intrusions: 8, ddos: 4, rogue: 2 },
    { name: 'Wed', intrusions: 6, ddos: 3, rogue: 3 },
    { name: 'Thu', intrusions: 9, ddos: 5, rogue: 1 },
    { name: 'Fri', intrusions: 7, ddos: 2, rogue: 4 },
    { name: 'Sat', intrusions: 4, ddos: 1, rogue: 0 },
    { name: 'Sun', intrusions: 3, ddos: 1, rogue: 1 },
];

const severityData = [
    { name: 'Critical', value: 3, fill: '#FF6B35' },
    { name: 'High', value: 8, fill: '#FFB800' },
    { name: 'Medium', value: 15, fill: '#00A3E0' },
    { name: 'Low', value: 24, fill: '#4CAF50' },
];

const threats = [
    {
        id: 1,
        type: 'Rogue AP',
        severity: 'Critical',
        detected: '5 mins ago',
        ap: 'Building A',
        ssid: 'FreeWiFi_Guest',
        signal: -45,
        status: 'Active',
    },
    {
        id: 2,
        type: 'DDoS Attack',
        severity: 'High',
        detected: '15 mins ago',
        ap: 'AP-08',
        packets: '5.2M packets/s',
        source: '192.168.x.x',
        status: 'Mitigating',
    },
    {
        id: 3,
        type: 'Unauthorized Device',
        severity: 'High',
        detected: '32 mins ago',
        ap: 'AP-03',
        mac: 'AA:BB:CC:DD:EE:FF',
        attempts: '47 failed auth',
        status: 'Blocked',
    },
    {
        id: 4,
        type: 'Channel Spoofing',
        severity: 'Medium',
        detected: '1 hour ago',
        ap: 'AP-12',
        source: 'Client MAC spoofing',
        pattern: 'Detected',
        status: 'Monitored',
    },
];

export default function SecurityDashboard() {
    const [selectedThreat, setSelectedThreat] = useState<typeof threats[0] | null>(null);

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
                        <FiShield className="text-2xl text-red-400" />
                    </div>
                    <h1 className="text-4xl font-bold gradient-text">Security Operations Center</h1>
                </div>
                <p className="text-slate-400">Advanced threat detection and real-time security monitoring</p>
            </motion.div>

            {/* Security Stats */}
            <motion.div
                variants={itemVariants}
                className="grid grid-cols-1 md:grid-cols-4 gap-6"
            >
                {[
                    { label: 'Threats Detected', value: '47', subtext: 'Last 24 hours', icon: FiAlertTriangle, color: 'text-red-400' },
                    { label: 'Mitigated', value: '44', subtext: '93.6% success rate', icon: FiLock, color: 'text-green-400' },
                    { label: 'Security Score', value: '92/100', subtext: '+5 vs week ago', icon: FiShield, color: 'text-blue-400' },
                    { label: 'Active Incidents', value: '4', subtext: '1 critical', icon: FiZap, color: 'text-orange-400' },
                ].map((stat, idx) => {
                    const Icon = stat.icon;
                    return (
                        <div key={idx} className="glass-effect p-6 rounded-xl">
                            <div className="flex items-start justify-between mb-2">
                                <div>
                                    <p className="text-slate-400 text-sm">{stat.label}</p>
                                    <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
                                </div>
                                <Icon className={`text-2xl ${stat.color}`} />
                            </div>
                            <p className="text-xs text-slate-500">{stat.subtext}</p>
                        </div>
                    );
                })}
            </motion.div>

            {/* Charts */}
            <motion.div
                variants={itemVariants}
                className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            >
                {/* Threats Over Time */}
                <motion.div
                    variants={itemVariants}
                    className="lg:col-span-2 glass-effect p-6 rounded-xl"
                >
                    <h3 className="text-lg font-semibold mb-4">Threat Detection Trends</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={threatData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                            <XAxis dataKey="name" stroke="#94a3b8" />
                            <YAxis stroke="#94a3b8" />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }}
                                labelStyle={{ color: '#f1f5f9' }}
                            />
                            <Legend />
                            <Bar dataKey="intrusions" stackId="a" fill="#FF6B35" />
                            <Bar dataKey="ddos" stackId="a" fill="#FFB800" />
                            <Bar dataKey="rogue" stackId="a" fill="#00A3E0" />
                        </BarChart>
                    </ResponsiveContainer>
                </motion.div>

                {/* Threat Severity Distribution */}
                <motion.div
                    variants={itemVariants}
                    className="glass-effect p-6 rounded-xl"
                >
                    <h3 className="text-lg font-semibold mb-4">Threat Severity</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={severityData}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={100}
                                paddingAngle={2}
                                dataKey="value"
                            >
                                {severityData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.fill} />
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

            {/* Active Threats */}
            <motion.div
                variants={itemVariants}
                className="glass-effect p-6 rounded-xl"
            >
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold">Active Threats</h3>
                    <span className="badge-danger">{threats.length} Active</span>
                </div>
                <div className="space-y-3">
                    {threats.map((threat, idx) => {
                        const severityColor = threat.severity === 'Critical' ? 'bg-red-500/20 text-red-400' :
                            threat.severity === 'High' ? 'bg-orange-500/20 text-orange-400' :
                                'bg-yellow-500/20 text-yellow-400';
                        const statusColor = threat.status === 'Active' ? 'text-red-400' :
                            threat.status === 'Mitigating' ? 'text-yellow-400' :
                                'text-green-400';

                        return (
                            <motion.div
                                key={idx}
                                whileHover={{ x: 4 }}
                                onClick={() => setSelectedThreat(threat)}
                                className="p-4 glass-effect rounded-lg hover:border-wap-primary/50 smooth-transition cursor-pointer"
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className={`px-3 py-1 text-xs rounded-full ${severityColor} font-semibold`}>
                                                {threat.severity}
                                            </span>
                                            <h4 className="font-semibold">{threat.type}</h4>
                                            <span className="text-xs text-slate-500">{threat.detected}</span>
                                        </div>
                                        <div className="text-sm text-slate-400 space-y-1">
                                            <p><strong>Location:</strong> {threat.ap}</p>
                                            {threat.ssid && <p><strong>SSID:</strong> {threat.ssid}</p>}
                                            {threat.mac && <p><strong>MAC:</strong> {threat.mac}</p>}
                                            {threat.packets && <p><strong>Attack Rate:</strong> {threat.packets}</p>}
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className={`text-xs font-semibold ${statusColor}`}>{threat.status}</span>
                                        <button className="block mt-2 px-3 py-1 bg-red-500/20 text-red-400 text-xs rounded hover:bg-red-500/30 smooth-transition">
                                            <FiX className="inline mr-1" /> Block
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </motion.div>

            {/* Threat Detail Modal */}
            {selectedThreat && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setSelectedThreat(null)}
                    className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
                >
                    <motion.div
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        onClick={(e) => e.stopPropagation()}
                        className="glass-effect-dark p-8 rounded-xl max-w-lg w-full"
                    >
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold gradient-text">{selectedThreat.type}</h2>
                            <button
                                onClick={() => setSelectedThreat(null)}
                                className="p-2 glass-effect rounded hover:border-red-500/50"
                            >
                                <FiX />
                            </button>
                        </div>
                        <div className="space-y-4 mb-6">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-slate-500 text-sm">Severity</p>
                                    <p className="font-semibold">{selectedThreat.severity}</p>
                                </div>
                                <div>
                                    <p className="text-slate-500 text-sm">Status</p>
                                    <p className="font-semibold">{selectedThreat.status}</p>
                                </div>
                            </div>
                            <div>
                                <p className="text-slate-500 text-sm mb-1">Details</p>
                                <div className="bg-slate-800/50 p-4 rounded text-sm space-y-2 text-slate-300">
                                    <p><strong>Detected:</strong> {selectedThreat.detected}</p>
                                    <p><strong>Location:</strong> {selectedThreat.ap}</p>
                                    {selectedThreat.ssid && <p><strong>SSID:</strong> {selectedThreat.ssid}</p>}
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <button className="flex-1 btn-primary">Take Action</button>
                            <button className="flex-1 btn-secondary">Dismiss</button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </motion.div>
    );
}
