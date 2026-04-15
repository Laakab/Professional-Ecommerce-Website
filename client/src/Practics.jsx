import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LayoutDashboard,
    Users,
    ShoppingBag,
    ClipboardList,
    BarChart3,
    Settings,
    Search,
    Bell,
    Menu,
    X,
    TrendingUp,
    TrendingDown,
    ChevronDown,
    User,
    DollarSign,
    Package,
    ShoppingCart,
    ArrowRight,
    ExternalLink,
    MoreVertical
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const SidebarItem = ({ icon: Icon, label, active, collapsed }) => (
    <motion.div
        whileHover={{ x: 4 }}
        className={cn(
            "flex items-center gap-4 px-4 py-3 cursor-pointer rounded-lg transition-colors duration-200",
            active ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20" : "text-slate-400 hover:text-white hover:bg-slate-800"
        )}
    >
        <Icon size={20} />
        {!collapsed && <span className="font-medium whitespace-nowrap">{label}</span>}
    </motion.div>
);

const StatCard = ({ title, value, trend, isUp, icon: Icon, color }) => (
    <motion.div
        whileHover={{ y: -5 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start justify-between"
    >
        <div>
            <p className="text-gray-500 text-sm font-medium mb-1">{title}</p>
            <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
            <div className={cn(
                "flex items-center gap-1 text-xs font-semibold mt-2 px-2 py-0.5 rounded-full inline-flex",
                isUp ? "text-green-600 bg-green-50" : "text-red-600 bg-red-50"
            )}>
                {isUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {trend}
            </div>
        </div>
        <div className={cn("p-3 rounded-xl", color)}>
            <Icon size={24} className="text-white" />
        </div>
    </motion.div>
);

const AdminDashboard = () => {
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', active: true },
        { icon: ShoppingBag, label: 'Products' },
        { icon: ClipboardList, label: 'Orders' },
        { icon: Users, label: 'Customers' },
        { icon: BarChart3, label: 'Analytics' },
        { icon: Settings, label: 'Settings' },
    ];

    const recentOrders = [
        { id: '#8812', customer: 'Sarah Johnson', email: 'sarah.j@example.com', product: 'Wireless Headphones', amount: '$299.00', status: 'Delivered', date: '2 mins ago' },
        { id: '#8811', customer: 'Michael Chen', email: 'm.chen@example.com', product: 'Mechanical Keyboard', amount: '$159.00', status: 'Processing', date: '15 mins ago' },
        { id: '#8810', customer: 'Emma Wilson', email: 'emma.w@example.com', product: '4K Monitor', amount: '$449.00', status: 'Pending', date: '1 hour ago' },
        { id: '#8809', customer: 'James Miller', email: 'j.miller@example.com', product: 'Ergonomic Mouse', amount: '$89.00', status: 'Shipped', date: '3 hours ago' },
    ];

    const topProducts = [
        { name: 'AirPods Pro 2', sales: 423, growth: '+12%', image: 'https://images.unsplash.com/photo-1588423770670-4599e042782c?w=100&h=100&fit=crop' },
        { name: 'MacBook Air M2', sales: 312, growth: '+8%', image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=100&h=100&fit=crop' },
        { name: 'Sony WH-1000XM5', sales: 284, growth: '+15%', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop' },
    ];

    const getStatusStyles = (status) => {
        switch (status) {
            case 'Delivered': return 'bg-green-100 text-green-700 border-green-200';
            case 'Processing': return 'bg-blue-100 text-blue-700 border-blue-200';
            case 'Pending': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
            case 'Shipped': return 'bg-purple-100 text-purple-700 border-purple-200';
            default: return 'bg-gray-100 text-gray-700 border-gray-200';
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex font-sans antialiased text-slate-900">
            {/* Sidebar - Desktop */}
            <motion.aside
                initial={false}
                animate={{ width: isSidebarCollapsed ? '80px' : '260px' }}
                className="hidden md:flex flex-col bg-slate-900 text-white transition-all duration-300 sticky top-0 h-screen overflow-hidden z-40"
            >
                <div className="p-6 flex items-center justify-between">
                    {!isSidebarCollapsed && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex items-center gap-2"
                        >
                            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                                <ShoppingCart size={18} className="text-white" />
                            </div>
                            <span className="text-xl font-bold tracking-tight">E-SHOP</span>
                        </motion.div>
                    )}
                    <button
                        onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                        className="p-1.5 hover:bg-slate-800 rounded-lg transition-colors"
                    >
                        <Menu size={20} />
                    </button>
                </div>

                <nav className="flex-1 px-4 space-y-1 mt-4">
                    {navItems.map((item, idx) => (
                        <SidebarItem key={idx} {...item} collapsed={isSidebarCollapsed} />
                    ))}
                </nav>

                <div className="p-4 border-t border-slate-800">
                    {!isSidebarCollapsed && (
                        <div className="bg-slate-800 rounded-xl p-4">
                            <p className="text-xs text-slate-400 mb-2">PRO PLAN</p>
                            <p className="text-sm font-medium mb-3">Upgrade your store!</p>
                            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs py-2 rounded-lg font-bold transition-colors">
                                UPGRADE NOW
                            </button>
                        </div>
                    )}
                </div>
            </motion.aside>

            {/* Sidebar - Mobile */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <div className="fixed inset-0 z-50 md:hidden">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
                        />
                        <motion.aside
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            className="absolute inset-y-0 left-0 w-72 bg-slate-900 text-white p-6 shadow-2xl"
                        >
                            <div className="flex justify-between items-center mb-10">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                                        <ShoppingCart size={18} className="text-white" />
                                    </div>
                                    <span className="text-xl font-bold tracking-tight">E-SHOP</span>
                                </div>
                                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 hover:bg-slate-800 rounded-full">
                                    <X size={24} />
                                </button>
                            </div>
                            <nav className="space-y-2">
                                {navItems.map((item, idx) => (
                                    <div key={idx} className={cn(
                                        "flex items-center gap-4 px-4 py-3 rounded-xl transition-all cursor-pointer",
                                        item.active ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"
                                    )}>
                                        <item.icon size={20} />
                                        <span className="font-medium">{item.label}</span>
                                    </div>
                                ))}
                            </nav>
                        </motion.aside>
                    </div>
                )}
            </AnimatePresence>

            <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
                {/* Header */}
                <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-gray-100 px-4 sm:px-8 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                        <button className="md:hidden p-2 hover:bg-gray-100 rounded-full" onClick={() => setIsMobileMenuOpen(true)}>
                            <Menu size={24} className="text-gray-600" />
                        </button>
                        <div className="relative group max-w-md w-full hidden sm:block">
                            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" size={18} />
                            <input
                                type="text"
                                placeholder="Search orders, customers..."
                                className="pl-11 pr-4 py-2.5 bg-gray-50 border-none focus:bg-white focus:ring-2 focus:ring-blue-100 rounded-2xl text-sm w-full transition-all"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-4">
                        <button className="relative p-2.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all">
                            <Bell size={20} />
                            <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>

                        <div className="h-8 w-[1px] bg-gray-200 mx-2 hidden sm:block"></div>

                        <div className="relative">
                            <button
                                onClick={() => setIsProfileOpen(!isProfileOpen)}
                                className="flex items-center gap-2 sm:gap-3 pl-1 pr-2 sm:pr-3 py-1 rounded-2xl hover:bg-gray-50 transition-all border border-transparent hover:border-gray-100"
                            >
                                <img
                                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
                                    alt="Avatar"
                                    className="w-9 h-9 rounded-xl object-cover ring-2 ring-blue-50"
                                />
                                <div className="hidden sm:block text-left">
                                    <p className="text-sm font-bold text-slate-900 leading-none">Alex Rivera</p>
                                    <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wider mt-1">Store Owner</p>
                                </div>
                                <ChevronDown size={14} className="text-gray-400" />
                            </button>
                            <AnimatePresence>
                                {isProfileOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                        className="absolute right-0 mt-3 w-56 bg-white border border-gray-100 rounded-2xl shadow-xl py-3 z-50 overflow-hidden"
                                    >
                                        <div className="px-4 pb-3 border-b border-gray-50 mb-2">
                                            <p className="text-xs text-gray-400 font-medium uppercase tracking-widest">Account</p>
                                        </div>
                                        <a href="#" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                                            <User size={16} /> Profile Settings
                                        </a>
                                        <a href="#" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                                            <ShoppingCart size={16} /> Store Front
                                        </a>
                                        <div className="border-t border-gray-50 my-2"></div>
                                        <a href="#" className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors font-medium">
                                            <ExternalLink size={16} /> Sign Out
                                        </a>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </header>

                {/* Main Content */}
                <main className="p-4 sm:p-8 space-y-8">
                    {/* Page Heading */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Overview</h1>
                            <p className="text-gray-500 font-medium">Insights and activity across your store.</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <button className="px-4 py-2.5 bg-white border border-gray-200 text-sm font-bold rounded-xl hover:bg-gray-50 transition-colors shadow-sm">
                                Download Report
                            </button>
                            <button className="px-4 py-2.5 bg-blue-600 text-white text-sm font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 flex items-center gap-2">
                                <Package size={18} /> Add Product
                            </button>
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        <StatCard
                            title="Total Revenue"
                            value="$124,592.00"
                            trend="+12.5%"
                            isUp={true}
                            icon={DollarSign}
                            color="bg-emerald-500"
                        />
                        <StatCard
                            title="Total Orders"
                            value="3,842"
                            trend="+8.2%"
                            isUp={true}
                            icon={Package}
                            color="bg-blue-500"
                        />
                        <StatCard
                            title="Total Customers"
                            value="1,204"
                            trend="+4.1%"
                            isUp={true}
                            icon={Users}
                            color="bg-indigo-500"
                        />
                        <StatCard
                            title="Average Order Value"
                            value="$42.50"
                            trend="-2.4%"
                            isUp={false}
                            icon={BarChart3}
                            color="bg-orange-500"
                        />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Main Chart Section */}
                        <div className="lg:col-span-2 bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-gray-100 relative overflow-hidden">
                            <div className="flex items-center justify-between mb-8">
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900">Revenue Analysis</h3>
                                    <p className="text-sm text-gray-500">Monthly sales performance</p>
                                </div>
                                <select className="bg-gray-50 border-none text-sm font-bold rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-100">
                                    <option>Last 6 Months</option>
                                    <option>Last Year</option>
                                </select>
                            </div>
                            <div className="h-[300px] bg-slate-50 rounded-2xl border-2 border-dashed border-gray-100 flex items-center justify-center text-gray-400 italic">
                                {/* Visual Placeholder for a complex chart */}
                                <div className="text-center">
                                    <BarChart3 size={48} className="mx-auto mb-4 opacity-20" />
                                    <p className="font-medium text-sm">Interactive Revenue Chart Component</p>
                                </div>
                            </div>
                        </div>

                        {/* Top Products */}
                        <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-gray-100">
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-lg font-bold text-slate-900">Popular Items</h3>
                                <button className="text-blue-600 text-sm font-bold hover:underline flex items-center gap-1">
                                    View All <ArrowRight size={14} />
                                </button>
                            </div>
                            <div className="space-y-6">
                                {topProducts.map((product, idx) => (
                                    <div key={idx} className="flex items-center justify-between group cursor-pointer">
                                        <div className="flex items-center gap-4">
                                            <img src={product.image} alt={product.name} className="w-12 h-12 rounded-xl object-cover ring-2 ring-gray-50 group-hover:ring-blue-100 transition-all" />
                                            <div>
                                                <p className="text-sm font-bold text-slate-900 leading-none mb-1">{product.name}</p>
                                                <p className="text-xs text-gray-500">{product.sales} sales</p>
                                            </div>
                                        </div>
                                        <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-lg">
                                            {product.growth}
                                        </span>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-8 pt-6 border-t border-gray-50">
                                <div className="bg-blue-50 rounded-2xl p-4 flex items-center gap-4">
                                    <div className="p-2 bg-white rounded-lg shadow-sm">
                                        <TrendingUp size={20} className="text-blue-600" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-blue-800 font-bold mb-0.5">Performance Spike</p>
                                        <p className="text-[10px] text-blue-600 leading-tight">Sales are up 14% compared to yesterday morning.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Recent Orders Table */}
                    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="px-6 sm:px-8 py-6 border-b border-gray-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                                <h3 className="text-lg font-bold text-slate-900">Recent Sales</h3>
                                <p className="text-sm text-gray-500">Track and manage your latest orders</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                    <input type="text" placeholder="Filter orders..." className="pl-10 pr-4 py-2 bg-gray-50 border-none rounded-xl text-xs w-full sm:w-48" />
                                </div>
                                <button className="p-2 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors">
                                    <MoreVertical size={20} className="text-gray-400" />
                                </button>
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left min-w-[800px]">
                                <thead>
                                    <tr className="bg-gray-50/50 text-gray-400 text-[11px] uppercase tracking-[0.1em] font-black">
                                        <th className="px-6 sm:px-8 py-4">Order ID</th>
                                        <th className="px-4 py-4">Customer</th>
                                        <th className="px-4 py-4">Product</th>
                                        <th className="px-4 py-4">Amount</th>
                                        <th className="px-4 py-4">Status</th>
                                        <th className="px-4 py-4">Date</th>
                                        <th className="px-6 sm:px-8 py-4 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {recentOrders.map((order, idx) => (
                                        <motion.tr
                                            key={idx}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: idx * 0.05 }}
                                            className="group hover:bg-gray-50/50 transition-all cursor-default"
                                        >
                                            <td className="px-6 sm:px-8 py-5 text-sm font-bold text-blue-600">{order.id}</td>
                                            <td className="px-4 py-5">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500">
                                                        {order.customer.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-bold text-slate-900 leading-none">{order.customer}</p>
                                                        <p className="text-xs text-gray-400 mt-1">{order.email}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-4 py-5 text-sm font-medium text-slate-600">{order.product}</td>
                                            <td className="px-4 py-5 text-sm font-black text-slate-900">{order.amount}</td>
                                            <td className="px-4 py-5">
                                                <span className={cn(
                                                    "px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider border",
                                                    getStatusStyles(order.status)
                                                )}>
                                                    {order.status}
                                                </span>
                                            </td>
                                            <td className="px-4 py-5 text-xs text-gray-400 font-medium">{order.date}</td>
                                            <td className="px-6 sm:px-8 py-5 text-right">
                                                <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all">
                                                    <ArrowRight size={18} />
                                                </button>
                                            </td>
                                        </motion.tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminDashboard;