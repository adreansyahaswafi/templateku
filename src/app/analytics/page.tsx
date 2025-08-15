'use client';

import React, { useState, useEffect } from 'react';
import {
    LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import {
    Users, DollarSign, ShoppingCart, Eye,
    ArrowUpRight, ArrowDownRight,
    MoreHorizontal
} from 'lucide-react';
import Breadcrumbs from '@/components/BreadCrumbs';

const AnalyticsPage = () => {
    const items: any = [
        { label: 'Analytics', href: '#' }, // 'current: true' indicates the active item
    ];

    // Sample data for charts
    const revenueData = [
        { month: 'Jan', revenue: 45000, expenses: 32000, profit: 13000 },
        { month: 'Feb', revenue: 52000, expenses: 35000, profit: 17000 },
        { month: 'Mar', revenue: 48000, expenses: 33000, profit: 15000 },
        { month: 'Apr', revenue: 61000, expenses: 40000, profit: 21000 },
        { month: 'May', revenue: 58000, expenses: 38000, profit: 20000 },
        { month: 'Jun', revenue: 67000, expenses: 42000, profit: 25000 },
        { month: 'Jul', revenue: 73000, expenses: 45000, profit: 28000 },
    ];

    const userGrowthData = [
        { date: '2024-01', users: 1200, newUsers: 300 },
        { date: '2024-02', users: 1800, newUsers: 450 },
        { date: '2024-03', users: 2400, newUsers: 380 },
        { date: '2024-04', users: 3200, newUsers: 520 },
        { date: '2024-05', users: 4100, newUsers: 680 },
        { date: '2024-06', users: 4900, newUsers: 720 },
        { date: '2024-07', users: 5800, newUsers: 850 },
    ];

    const deviceData = [
        { name: 'Desktop', value: 45, color: '#8B5CF6' },
        { name: 'Mobile', value: 38, color: '#06B6D4' },
        { name: 'Tablet', value: 17, color: '#10B981' },
    ];

    const trafficSources = [
        { source: 'Organic Search', visitors: 12500, percentage: 42 },
        { source: 'Direct', visitors: 8200, percentage: 28 },
        { source: 'Social Media', visitors: 4800, percentage: 16 },
        { source: 'Email', visitors: 2100, percentage: 7 },
        { source: 'Referral', visitors: 2000, percentage: 7 },
    ];

    const kpiData = [
        {
            title: 'Total Revenue',
            value: '$284,900',
            change: '+12.5%',
            trend: 'up',
            icon: DollarSign,
            color: 'from-green-400 to-emerald-600'
        },
        {
            title: 'Active Users',
            value: '5,847',
            change: '+8.2%',
            trend: 'up',
            icon: Users,
            color: 'from-blue-400 to-blue-600'
        },
        {
            title: 'Total Orders',
            value: '2,341',
            change: '-3.1%',
            trend: 'down',
            icon: ShoppingCart,
            color: 'from-purple-400 to-purple-600'
        },
        {
            title: 'Page Views',
            value: '94,582',
            change: '+15.3%',
            trend: 'up',
            icon: Eye,
            color: 'from-orange-400 to-red-500'
        },
    ];

    const realtimeData = [
        { time: '12:00', visitors: 145 },
        { time: '12:15', visitors: 168 },
        { time: '12:30', visitors: 192 },
        { time: '12:45', visitors: 158 },
        { time: '13:00', visitors: 203 },
        { time: '13:15', visitors: 176 },
        { time: '13:30', visitors: 234 },
    ];

    const CustomTooltip = ({ active, payload, label }: { active?: number, payload?: [any], label?: string }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-white/95 backdrop-blur-sm p-4 rounded-2xl shadow-2xl border border-gray-200/50">
                    <p className="font-semibold text-gray-900">{label}</p>
                    {payload.map((entry, index) => (
                        <p key={index} className="text-sm" style={{ color: entry.color }}>
                            {entry.name}: {typeof entry.value === 'number' ? entry.value.toLocaleString() : entry.value}
                        </p>
                    ))}
                </div>
            );
        }
        return null;
    };

    return (
        <div className="relative">
            <div className='mb-6'>
                <Breadcrumbs items={items} />
            </div>
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {kpiData.map((kpi, index) => (
                    <div key={index} className="relative group">
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                        <div className="relative bg-white/95 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border border-white/20 transform transition-all duration-300 hover:scale-105">
                            <div className="flex items-center justify-between mb-4">
                                <div className={`p-3 rounded-2xl bg-gradient-to-r ${kpi.color} shadow-lg`}>
                                    <kpi.icon className="h-6 w-6 text-white" />
                                </div>
                                <div className={`flex items-center space-x-1 text-sm font-semibold ${kpi.trend === 'up' ? 'text-green-600' : 'text-red-600'
                                    }`}>
                                    {kpi.trend === 'up' ? (
                                        <ArrowUpRight className="h-4 w-4" />
                                    ) : (
                                        <ArrowDownRight className="h-4 w-4" />
                                    )}
                                    <span>{kpi.change}</span>
                                </div>
                            </div>
                            <h3 className="text-3xl font-bold text-gray-900 mb-2">{kpi.value}</h3>
                            <p className="text-gray-600 font-medium">{kpi.title}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                {/* Revenue Chart */}
                <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border border-white/20">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-bold text-gray-900">Revenue Overview</h3>
                        <button className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
                            <MoreHorizontal className="h-5 w-5 text-gray-600" />
                        </button>
                    </div>
                    <ResponsiveContainer width="100%" height={300}>
                        <AreaChart data={revenueData}>
                            <defs>
                                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.8} />
                                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.1} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                            <XAxis dataKey="month" stroke="#6B7280" />
                            <YAxis stroke="#6B7280" />
                            <Tooltip content={<CustomTooltip active={undefined} payload={undefined} label={undefined} />} />
                            <Area
                                type="monotone"
                                dataKey="revenue"
                                stroke="#8B5CF6"
                                fillOpacity={1}
                                fill="url(#revenueGradient)"
                                strokeWidth={3}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                {/* User Growth Chart */}
                <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border border-white/20">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-bold text-gray-900">User Growth</h3>
                        <div className="flex items-center space-x-2">
                            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                            <span className="text-sm text-gray-600">Total Users</span>
                        </div>
                    </div>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={userGrowthData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                            <XAxis dataKey="date" stroke="#6B7280" />
                            <YAxis stroke="#6B7280" />
                            <Tooltip content={<CustomTooltip active={undefined} payload={undefined} label={undefined} />} />
                            <Line
                                type="monotone"
                                dataKey="users"
                                stroke="#3B82F6"
                                strokeWidth={4}
                                dot={{ fill: '#3B82F6', strokeWidth: 2, r: 6 }}
                                activeDot={{ r: 8, fill: '#3B82F6' }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Bottom Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Device Usage */}
                <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border border-white/20">
                    <h3 className="text-xl font-bold text-gray-900 mb-6">Device Usage</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                            <Pie
                                data={deviceData}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={90}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {deviceData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip content={<CustomTooltip />} />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="space-y-3 mt-4">
                        {deviceData.map((item, index) => (
                            <div key={index} className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                                    <span className="text-sm font-medium text-gray-700">{item.name}</span>
                                </div>
                                <span className="text-sm font-bold text-gray-900">{item.value}%</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Traffic Sources */}
                <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border border-white/20">
                    <h3 className="text-xl font-bold text-gray-900 mb-6">Traffic Sources</h3>
                    <div className="space-y-4">
                        {trafficSources.map((source, index) => (
                            <div key={index} className="group">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm font-medium text-gray-700">{source.source}</span>
                                    <span className="text-sm font-bold text-gray-900">{source.visitors.toLocaleString()}</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div
                                        className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-1000 group-hover:from-purple-600 group-hover:to-pink-600"
                                        style={{ width: `${source.percentage}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Real-time Activity */}
                <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border border-white/20">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-bold text-gray-900">Real-time Activity</h3>
                        <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            <span className="text-sm text-gray-600">Live</span>
                        </div>
                    </div>
                    <ResponsiveContainer width="100%" height={200}>
                        <BarChart data={realtimeData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                            <XAxis dataKey="time" stroke="#6B7280" />
                            <YAxis stroke="#6B7280" />
                            <Tooltip content={<CustomTooltip />} />
                            <Bar dataKey="visitors" fill="#10B981" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                    <div className="mt-4 flex items-center justify-between">
                        <span className="text-sm text-gray-600">Current visitors</span>
                        <span className="text-2xl font-bold text-gray-900">234</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AnalyticsPage;