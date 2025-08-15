'use client';

import {
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import {
    Users, TrendingUp, DollarSign, ShoppingBag, User,
    ArrowUp, ArrowDown, Eye
} from 'lucide-react';
import Breadcrumbs from '@/components/BreadCrumbs';

type Props = {
    title: string,
    value: any,
    change: number,
    icon: any, color: string
};

const Dashboard = () => {
    const items: any = [
        { label: 'Dashboard', href: '#' }, // 'current: true' indicates the active item
    ];
    // Sample data
    const salesData = [
        { month: 'Jan', sales: 4000, revenue: 2400 },
        { month: 'Feb', sales: 3000, revenue: 1398 },
        { month: 'Mar', sales: 2000, revenue: 9800 },
        { month: 'Apr', sales: 2780, revenue: 3908 },
        { month: 'May', sales: 1890, revenue: 4800 },
        { month: 'Jun', sales: 2390, revenue: 3800 },
    ];

    const pieData = [
        { name: 'Mobile', value: 45, color: '#8b5cf6' },
        { name: 'Desktop', value: 35, color: '#06b6d4' },
        { name: 'Tablet', value: 20, color: '#f59e0b' },
    ];

    const recentActivities = [
        { id: 1, user: 'John Doe', action: 'Made a purchase', time: '2 minutes ago', amount: '$299' },
        { id: 2, user: 'Sarah Wilson', action: 'Signed up', time: '5 minutes ago', amount: null },
        { id: 3, user: 'Mike Johnson', action: 'Updated profile', time: '10 minutes ago', amount: null },
        { id: 4, user: 'Emily Davis', action: 'Made a purchase', time: '15 minutes ago', amount: '$149' },
    ];

    const StatCard = ({ title, value, change, icon: Icon, color }: Props) => (
        <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-medium text-gray-600">{title}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
                    <div className="flex items-center mt-2">
                        {change > 0 ? (
                            <ArrowUp className="w-4 h-4 text-green-500 mr-1" />
                        ) : (
                            <ArrowDown className="w-4 h-4 text-red-500 mr-1" />
                        )}
                        <span className={`text-sm font-medium ${change > 0 ? 'text-green-500' : 'text-red-500'}`}>
                            {Math.abs(change)}%
                        </span>
                        <span className="text-xs text-gray-500 ml-1">vs last month</span>
                    </div>
                </div>
                <div className={`p-3 rounded-lg ${color}`}>
                    <Icon className="w-6 h-6 text-white" />
                </div>
            </div>
        </div>
    );

    return (
        <div className="flex h-screen">
            <div className="flex-1 flex gap-4 flex-col overflow-hidden">
                {/* <h2 className='text-black font-bold text-xl'>Dashboard</h2> */}
                <Breadcrumbs items={items} />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <StatCard
                        title="Total Revenue"
                        value="$54,239"
                        change={12.5}
                        icon={DollarSign}
                        color="bg-gradient-to-r from-green-500 to-emerald-500"
                    />
                    <StatCard
                        title="Total Users"
                        value="1,429"
                        change={8.2}
                        icon={Users}
                        color="bg-gradient-to-r from-blue-500 to-cyan-500"
                    />
                    <StatCard
                        title="Total Orders"
                        value="892"
                        change={-3.1}
                        icon={ShoppingBag}
                        color="bg-gradient-to-r from-purple-500 to-pink-500"
                    />
                    <StatCard
                        title="Growth Rate"
                        value="23.5%"
                        change={15.3}
                        icon={TrendingUp}
                        color="bg-gradient-to-r from-orange-500 to-red-500"
                    />
                </div>

                {/* Charts Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                    {/* Sales Chart */}
                    <div className="bg-white rounded-xl p-6 shadow-lg">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-800">Sales Overview</h3>
                            <div className="flex space-x-2">
                                <button className="px-3 py-1 text-sm bg-purple-100 text-purple-600 rounded-lg hover:bg-purple-200">
                                    Month
                                </button>
                                <button className="px-3 py-1 text-sm text-gray-600 rounded-lg hover:bg-gray-100">
                                    Year
                                </button>
                            </div>
                        </div>
                        <ResponsiveContainer width="100%" height={300}>
                            <AreaChart data={salesData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" />
                                <YAxis />
                                <Tooltip />
                                <Area
                                    type="monotone"
                                    dataKey="revenue"
                                    stroke="#8b5cf6"
                                    fill="url(#colorRevenue)"
                                />
                                <defs>
                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.1} />
                                    </linearGradient>
                                </defs>
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Traffic Sources */}
                    <div className="bg-white rounded-xl p-6 shadow-lg">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4">Traffic Sources</h3>
                        <div className="flex items-center justify-center">
                            <ResponsiveContainer width="100%" height={250}>
                                <PieChart>
                                    <Pie
                                        data={pieData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={100}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {pieData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="mt-4 space-y-2">
                            {pieData.map((item, index) => (
                                <div key={index} className="flex items-center justify-between">
                                    <div className="flex items-center">
                                        <div
                                            className="w-3 h-3 rounded-full mr-2"
                                            style={{ backgroundColor: item.color }}
                                        />
                                        <span className="text-sm text-gray-600">{item.name}</span>
                                    </div>
                                    <span className="text-sm font-medium text-gray-800">{item.value}%</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Recent Activities */}
                <div className="bg-white rounded-xl p-6 shadow-lg overflow-auto">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-gray-800">Recent Activities</h3>
                        <button className="flex items-center px-4 py-2 text-sm text-purple-600 hover:text-purple-700">
                            <Eye className="w-4 h-4 mr-2" />
                            View All
                        </button>
                    </div>
                    <div className="space-y-4">
                        {recentActivities.map((activity) => (
                            <div key={activity.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                                <div className="flex items-center">
                                    <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mr-3">
                                        <User className="w-5 h-5 text-white" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-800">{activity.user}</p>
                                        <p className="text-sm text-gray-600">{activity.action}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm text-gray-500">{activity.time}</p>
                                    {activity.amount && (
                                        <p className="text-sm font-medium text-green-600">{activity.amount}</p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;