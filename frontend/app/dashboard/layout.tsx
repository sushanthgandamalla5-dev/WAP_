'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    FiMenu,
    FiX,
    FiLogOut,
    FiSettings,
    FiBell,
    FiGrid,
    FiShield,
    FiMonitor,
    FiCube,
    FiFileText,
    FiUsers,
    FiWifi,
    FiActivity,
    FiCpu,
} from 'react-icons/fi';

interface SidebarItem {
    icon: React.ReactNode;
    label: string;
    href: string;
    badge?: number;
    color?: string;
}

const sidebarItems: SidebarItem[] = [
    { icon: <FiGrid />, label: 'Dashboard', href: '/dashboard' },
    { icon: <FiCpu />, label: 'AI Operations', href: '/dashboard/aiops', color: 'text-purple-400' },
    { icon: <FiShield />, label: 'Security Center', href: '/dashboard/security', badge: 3, color: 'text-red-400' },
    { icon: <FiWifi />, label: 'Access Points', href: '/dashboard/access-points' },
    { icon: <FiUsers />, label: 'Devices', href: '/dashboard/devices' },
    { icon: <FiMonitor />, label: 'Monitoring', href: '/dashboard/monitoring', color: 'text-green-400' },
    { icon: <FiCube />, label: '3D Network', href: '/dashboard/digital-twin', color: 'text-blue-400' },
    { icon: <FiFileText />, label: 'Reports', href: '/dashboard/reports' },
    { icon: <FiActivity />, label: 'Logs & Audit', href: '/dashboard/logs' },
];

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [sidebarOpen, setSidebarOpen] = useState(true);

    return (
        <div className="min-h-screen bg-gradient-to-br from-wap-dark via-slate-900 to-black">
            {/* Sidebar */}
            <motion.aside
                initial={{ x: -280 }}
                animate={{ x: sidebarOpen ? 0 : -280 }}
                transition={{ duration: 0.3 }}
                className="fixed left-0 top-0 w-64 h-screen glass-effect-dark border-r border-white/10 z-40 overflow-y-auto"
            >
                {/* Logo */}
                <div className="p-6 border-b border-white/10">
                    <Link href="/dashboard" className="flex items-center gap-2 group">
                        <div className="w-10 h-10 bg-gradient-to-br from-wap-primary to-wap-secondary rounded-lg flex items-center justify-center">
                            <FiWifi className="text-white" />
                        </div>
                        <div>
                            <div className="font-bold gradient-text">WAP System</div>
                            <div className="text-xs text-slate-500">Enterprise Edition</div>
                        </div>
                    </Link>
                </div>

                {/* Navigation */}
                <nav className="p-4 space-y-2">
                    {sidebarItems.map((item, idx) => (
                        <motion.div key={idx} whileHover={{ x: 5 }}>
                            <Link
                                href={item.href}
                                className="flex items-center justify-between p-3 glass-effect rounded-lg hover:border-wap-primary/50 smooth-transition group"
                            >
                                <div className="flex items-center gap-3">
                                    <span className={`text-lg ${item.color || 'text-slate-400'}`}>{item.icon}</span>
                                    <span className="text-sm font-medium">{item.label}</span>
                                </div>
                                {item.badge && (
                                    <span className="px-2 py-1 bg-red-500/20 text-red-400 text-xs rounded-full font-semibold">
                                        {item.badge}
                                    </span>
                                )}
                            </Link>
                        </motion.div>
                    ))}
                </nav>

                {/* Sidebar Footer */}
                <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10 glass-effect-dark">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-gradient-to-br from-wap-primary to-wap-secondary rounded-full"></div>
                        <div>
                            <div className="text-sm font-semibold">Admin User</div>
                            <div className="text-xs text-slate-500">Super Administrator</div>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button className="flex-1 p-2 glass-effect rounded hover:border-wap-primary/50 smooth-transition">
                            <FiSettings className="mx-auto" />
                        </button>
                        <button className="flex-1 p-2 glass-effect rounded hover:border-red-500/50 smooth-transition">
                            <FiLogOut className="mx-auto text-red-400" />
                        </button>
                    </div>
                </div>
            </motion.aside>

            {/* Main Content */}
            <div className={`transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-0'}`}>
                {/* Top Header */}
                <header className="glass-effect-dark border-b border-white/10 sticky top-0 z-30">
                    <div className="px-6 py-4 flex items-center justify-between">
                        <button
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            className="p-2 glass-effect rounded-lg hover:border-wap-primary/50 smooth-transition"
                        >
                            {sidebarOpen ? <FiX /> : <FiMenu />}
                        </button>

                        <div className="flex items-center gap-4">
                            {/* Search Bar */}
                            <div className="hidden lg:flex items-center gap-2 glass-effect px-4 py-2 rounded-lg">
                                <input
                                    type="text"
                                    placeholder="Search APs, devices..."
                                    className="bg-transparent text-sm text-white focus:outline-none w-64"
                                />
                            </div>

                            {/* Notifications */}
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                className="relative p-2 glass-effect rounded-lg hover:border-wap-primary/50 smooth-transition"
                            >
                                <FiBell />
                                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                            </motion.button>

                            {/* Settings */}
                            <button className="p-2 glass-effect rounded-lg hover:border-wap-primary/50 smooth-transition">
                                <FiSettings />
                            </button>

                            {/* User Avatar */}
                            <div className="w-10 h-10 bg-gradient-to-br from-wap-primary to-wap-secondary rounded-full cursor-pointer hover:scale-110 smooth-transition"></div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="p-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                    >
                        {children}
                    </motion.div>
                </main>
            </div>

            {/* Mobile Overlay */}
            {sidebarOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setSidebarOpen(false)}
                    className="fixed inset-0 bg-black/50 lg:hidden z-30"
                />
            )}
        </div>
    );
}
