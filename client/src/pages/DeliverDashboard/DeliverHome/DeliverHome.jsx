import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Truck,
    Package,
    CheckCircle,
    Clock,
    DollarSign,
    AlertCircle,
    TrendingUp,
    RefreshCw,
    Search,
    Navigation,
    Phone
} from 'lucide-react';

const DeliverHome = () => {
    const [summaryStats, setSummaryStats] = useState({
        assigned: 0,
        delivered: 0,
        highPriority: 0,
        totalEarnings: 0
    });
    const [recentDeliveries, setRecentDeliveries] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const user = JSON.parse(localStorage.getItem('user'));
                if (!user || !user._id) return;

                const response = await fetch(`/api/delivery/stats?deliveryBoyId=${user._id}`);
                const data = await response.json();
                if (response.ok) {
                    setSummaryStats({
                        assigned: data.assigned,
                        delivered: data.delivered,
                        highPriority: data.highPriority,
                        totalEarnings: data.totalEarnings
                    });
                    setRecentDeliveries(data.recentDeliveries);
                }
            } catch (error) {
                console.error("Error fetching delivery stats:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    const sectionVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    return (
        <div className="space-y-8">
            {/* Stats Cards */}
            <motion.div
                variants={sectionVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
                <motion.div
                    whileHover={{ y: -4 }}
                    className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-2xl p-6 shadow-lg"
                >
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="text-3xl font-bold">{summaryStats.assigned}</div>
                            <div className="text-blue-100 mt-1">Orders Assigned</div>
                        </div>
                        <Package className="w-12 h-12 opacity-80" />
                    </div>
                </motion.div>

                <motion.div
                    whileHover={{ y: -4 }}
                    className="bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl p-6 shadow-lg"
                >
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="text-3xl font-bold">{summaryStats.delivered}</div>
                            <div className="text-green-100 mt-1">Orders Delivered</div>
                        </div>
                        <CheckCircle className="w-12 h-12 opacity-80" />
                    </div>
                </motion.div>

                <motion.div
                    whileHover={{ y: -4 }}
                    className="bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-2xl p-6 shadow-lg"
                >
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="text-3xl font-bold">{summaryStats.highPriority}</div>
                            <div className="text-red-100 mt-1">High Priority</div>
                        </div>
                        <AlertCircle className="w-12 h-12 opacity-80" />
                    </div>
                </motion.div>

                <motion.div
                    whileHover={{ y: -4 }}
                    className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl p-6 shadow-lg"
                >
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="text-3xl font-bold">${summaryStats.totalEarnings.toFixed(2)}</div>
                            <div className="text-purple-100 mt-1">Total Earnings</div>
                        </div>
                        <DollarSign className="w-12 h-12 opacity-80" />
                    </div>
                </motion.div>
            </motion.div>

            {/* Main Content Info */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <motion.div
                    variants={sectionVariants}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: 0.1 }}
                    className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
                >
                    <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                        <TrendingUp className="mr-2 text-blue-600" /> Performance Overview
                    </h3>
                    <div className="space-y-4">
                        <div className="p-4 bg-gray-50 rounded-xl flex items-center justify-between">
                            <span className="text-gray-600 font-medium">Average Delivery Time</span>
                            <span className="text-gray-900 font-bold">24 mins</span>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-xl flex items-center justify-between">
                            <span className="text-gray-600 font-medium">Customer Rating</span>
                            <span className="text-gray-900 font-bold">4.8 / 5.0</span>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-xl flex items-center justify-between">
                            <span className="text-gray-600 font-medium">On-Time Rate</span>
                            <span className="text-gray-900 font-bold">96%</span>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    variants={sectionVariants}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: 0.2 }}
                    className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
                >
                    <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                        <Clock className="mr-2 text-purple-600" /> Recent Activity
                    </h3>
                    <div className="space-y-4">
                        {recentDeliveries.length > 0 ? (
                            recentDeliveries.map((delivery, i) => (
                                <div key={delivery._id} className="flex items-start gap-4 p-3 border-b border-gray-50 last:border-0">
                                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                                        <CheckCircle size={18} className="text-blue-600" />
                                    </div>
                                    <div>
                                        <p className="text-gray-900 font-medium">Order #{delivery.orderId} - {delivery.status.replace(/_/g, ' ')}</p>
                                        <p className="text-sm text-gray-500">
                                            {new Date(delivery.updatedAt).toLocaleDateString()} • {delivery.shippingInfo?.city || 'Location N/A'}
                                        </p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-center py-6 text-gray-500">No recent activity</p>
                        )}
                    </div>
                </motion.div>
            </div>

            {/* Quick Actions */}
            <motion.div
                variants={sectionVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.3 }}
                className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 text-white"
            >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                    <div className="mb-6 lg:mb-0">
                        <h3 className="text-2xl font-bold mb-2">Ready to start?</h3>
                        <p className="text-gray-300">Check your assigned deliveries and start your route</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button className="flex items-center justify-center bg-white text-gray-900 px-6 py-3 rounded-xl font-bold hover:bg-gray-100 transition-colors">
                            <Package size={18} className="mr-2" />
                            View Assigned
                        </button>
                        <button className="flex items-center justify-center bg-transparent border-2 border-white text-white px-6 py-3 rounded-xl font-bold hover:bg-white/10 transition-colors">
                            <Navigation size={18} className="mr-2" />
                            Plan Route
                        </button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default DeliverHome;
