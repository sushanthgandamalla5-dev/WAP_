'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    BarChart,
    Bar,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from 'recharts';
import { FiWifi, FiRefreshCw, FiSliders, FiDownload, FiUpload, FiSettings } from 'react-icons/fi';
import apiClient from '@/lib/api-client';

export default function AccessPointsPage() {
    const [selectedAP, setSelectedAP] = useState<any | null>(null);
    const [accessPoints, setAccessPoints] = useState<any[]>([]);
    const [channelUtilization, setChannelUtilization] = useState<any[]>([]);

    useEffect(() => {
        const fetchAps = async () => {
            try {
                // Mock default states for MVP
                setAccessPoints([
                    { id: 'AP-001', location: 'Building A - Floor 1', clients: 45, utilization: 85, signal: -30, status: 'online', uptime: '98.2%' },
                    { id: 'AP-002', location: 'Building A - Floor 2', clients: 32, utilization: 72, signal: -38, status: 'online', uptime: '99.1%' },
                    { id: 'AP-003', location: 'Building B - Floor 1', clients: 38, utilization: 68, signal: -35, status: 'online', uptime: '97.8%' },
                    { id: 'AP-004', location: 'Building B - Floor 2', clients: 52, utilization: 92, signal: -28, status: 'online', uptime: '98.9%' },
                    { id: 'AP-005', location: 'Courtyard', clients: 28, utilization: 55, signal: -42, status: 'offline', uptime: '0%' },
                ]);

                setChannelUtilization([
                    { channel: '1', utilization: 65 },
                    { channel: '6', utilization: 78 },
                    { channel: '11', utilization: 45 },
                    { channel: '36', utilization: 82 },
                    { channel: '40', utilization: 58 },
                ]);

                const res = await apiClient.getAccessPoints().catch(() => null);
                if (res?.data && res.data.data) {
                    setAccessPoints(res.data.data.map((ap: any) => ({
                        id: ap.id || ap.mac_address,
                        location: ap.location || 'Unknown',
                        clients: Math.floor(Math.random() * 50),
                        utilization: Math.floor(Math.random() * 100),
                        signal: -30 - Math.floor(Math.random() * 50),
                        status: ap.status || 'online',
                        uptime: '99.9%'
                    })));
                }
            } catch (e) {
                console.error(e);
            }
        };
        fetchAps();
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
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 glass-effect rounded-lg">
                            <FiWifi className="text-2xl text-wap-primary" />
                        </div>
                        <div>
                            <h1 className="text-4xl font-bold gradient-text">Access Points</h1>
                            <p className="text-slate-400">Manage and monitor wireless access points</p>
                        </div>
                    </div>
                    <button className="btn-primary flex items-center gap-2">
                        <FiRefreshCw /> Sync All
                    </button>
                </div>
            </motion.div>

            {/* Stats */}
            <motion.div
                variants={itemVariants}
                className="grid grid-cols-1 md:grid-cols-4 gap-6"
            >
                {[
                    { label: 'Total APs', value: '150', online: '128' },
                    { label: 'Avg Utilization', value: '74%', trend: '+5%' },
                    { label: 'Total Clients', value: '8,847', status: 'Connected' },
                    { label: 'Network Health', value: '92%', status: 'Excellent' },
                ].map((stat, idx) => (
                    <div key={idx} className="glass-effect p-6 rounded-xl">
                        <p className="text-slate-400 text-sm mb-2">{stat.label}</p>
                        <p className="text-3xl font-bold mb-1">{stat.value}</p>
                        <p className="text-xs text-slate-500">{(stat as any).online || (stat as any).trend || (stat as any).status}</p>
                    </div>
                ))}
            </motion.div>

            {/* Channel Utilization */}
            <motion.div
                variants={itemVariants}
                className="glass-effect p-6 rounded-xl"
            >
                <h3 className="text-lg font-semibold mb-4">Channel Utilization</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={channelUtilization}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                        <XAxis dataKey="channel" stroke="#94a3b8" />
                        <YAxis stroke="#94a3b8" />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }}
                            labelStyle={{ color: '#f1f5f9' }}
                        />
                        <Bar dataKey="utilization" fill="#0066CC" radius={[8, 8, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </motion.div>

            {/* Access Points Table */}
            <motion.div
                variants={itemVariants}
                className="glass-effect p-6 rounded-xl overflow-x-auto"
            >
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold">Connected Access Points</h3>
                    <button className="text-wap-primary hover:text-wap-secondary text-sm">View All ({accessPoints.length})</button>
                </div>

                <div className="min-w-full">
                    <div className="grid grid-cols-7 gap-4 p-4 bg-slate-800/30 rounded-lg mb-2 font-semibold text-sm">
                        <div>AP ID</div>
                        <div>Location</div>
                        <div>Clients</div>
                        <div>Utilization</div>
                        <div>Signal</div>
                        <div>Uptime</div>
                        <div>Actions</div>
                    </div>

                    <div className="space-y-2">
                        {accessPoints.map((ap, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ x: 4 }}
                                className="grid grid-cols-7 gap-4 p-4 glass-effect rounded-lg hover:border-wap-primary/50 smooth-transition items-center"
                            >
                                <div className="font-semibold text-wap-primary">{ap.id}</div>
                                <div className="text-sm text-slate-400">{ap.location}</div>
                                <div>{ap.clients}</div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-16 h-2 bg-slate-700 rounded-full overflow-hidden">
                                            <div
                                                style={{ width: `${ap.utilization}%` }}
                                                className="h-full bg-gradient-to-r from-wap-primary to-wap-secondary"
                                            ></div>
                                        </div>
                                        <span className="text-sm">{ap.utilization}%</span>
                                    </div>
                                </div>
                                <div className="text-sm">{ap.signal} dBm</div>
                                <div className={`text-sm ${ap.status === 'online' ? 'text-green-400' : 'text-red-400'}`}>{ap.uptime}</div>
                                <div className="flex gap-2">
                                    <button className="p-1 glass-effect rounded hover:border-wap-primary/50">
                                        <FiSettings className="text-sm" />
                                    </button>
                                    <button
                                        onClick={() => setSelectedAP(ap)}
                                        className="px-3 py-1 text-xs glass-effect rounded hover:border-wap-primary/50"
                                    >
                                        Details
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* AP Detail Modal */}
            {selectedAP && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setSelectedAP(null)}
                    className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
                >
                    <motion.div
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        onClick={(e) => e.stopPropagation()}
                        className="glass-effect-dark p-8 rounded-xl max-w-2xl w-full max-h-96 overflow-y-auto"
                    >
                        <h2 className="text-2xl font-bold gradient-text mb-6">{selectedAP.id} Details</h2>
                        <div className="grid grid-cols-2 gap-6 mb-6">
                            <div>
                                <p className="text-slate-500 text-sm">Location</p>
                                <p className="font-semibold">{selectedAP.location}</p>
                            </div>
                            <div>
                                <p className="text-slate-500 text-sm">Status</p>
                                <p className="font-semibold text-green-400">{selectedAP.status}</p>
                            </div>
                            <div>
                                <p className="text-slate-500 text-sm">Connected Clients</p>
                                <p className="font-semibold">{selectedAP.clients}</p>
                            </div>
                            <div>
                                <p className="text-slate-500 text-sm">Utilization</p>
                                <p className="font-semibold">{selectedAP.utilization}%</p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <button className="flex-1 btn-primary">Configure</button>
                            <button className="flex-1 btn-secondary">Restart</button>
                            <button className="flex-1 btn-outline">Close</button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </motion.div>
    );
}
