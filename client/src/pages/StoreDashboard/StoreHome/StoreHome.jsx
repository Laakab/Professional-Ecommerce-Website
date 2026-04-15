import React from 'react';
import { motion } from 'framer-motion';
import {
    ShoppingCart,
    Truck,
    Users,
    TrendingUp,
    CheckCircle,
    AlertCircle,
    X
} from 'lucide-react';
import {
    FiBarChart2,
    FiShoppingBag,
    FiPackage,
    FiTruck
} from 'react-icons/fi';

const StoreHome = () => {
    const [stats, setStats] = React.useState(null);
    const [latestProducts, setLatestProducts] = React.useState([]);

    React.useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await fetch('/api/seller/stats');
                if (response.ok) {
                    const data = await response.json();
                    setStats(data);
                }

                const productsResponse = await fetch('/api/seller/products');
                if (productsResponse.ok) {
                    const products = await productsResponse.json();
                    setLatestProducts(products.slice(0, 5));
                }
            } catch (error) {
                console.error('Fetch Seller Stats Error:', error);
            }
        };
        fetchStats();
    }, []);

    const orderData = {
        total: stats?.totalOrders || 1245,
        pending: stats?.pendingOrders || 42,
        completed: stats?.completedOrders || 1203
    };

    const deliveryData = {
        delivered: stats?.deliveredItems || 845,
        inTransit: stats?.inTransitItems || 89,
        pending: stats?.pendingOrders || 67
    };

    const visitorData = {
        total: stats?.totalVisitors || 12560,
        today: stats?.todayVisitors || 342
    };

    const stockData = latestProducts.length > 0 ? latestProducts.map(p => ({
        id: p._id,
        name: p.name,
        stock: p.stock,
        status: p.stock > 10 ? 'In Stock' : p.stock > 0 ? 'Low Stock' : 'Out of Stock'
    })) : [
        { id: 1, name: 'Premium Headphones', stock: 45, status: 'In Stock' },
        { id: 2, name: 'Wireless Mouse', stock: 8, status: 'Low Stock' },
        { id: 3, name: 'Mechanical Keyboard', stock: 0, status: 'Out of Stock' },
        { id: 4, name: '4K Monitor', stock: 23, status: 'In Stock' },
        { id: 5, name: 'Laptop Stand', stock: 3, status: 'Low Stock' },
    ];

    const monthlyProgress = [65, 59, 80, 81, 56, 55, 40, 78, 90, 85, 92, 88];

    return (
        <div className="max-w-7xl mx-auto py-6">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Store Dashboard</h1>
                <p className="text-gray-600 mt-2">Welcome back! Here's what's happening with your store today.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <motion.div
                    whileHover={{ y: -5 }}
                    className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200"
                >
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-gray-700">Order Summary</h3>
                        <ShoppingCart className="w-8 h-8 text-blue-500" />
                    </div>
                    <div className="space-y-3">
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">Total Orders</span>
                            <span className="text-2xl font-bold text-gray-800">{orderData.total}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">Pending</span>
                            <span className="text-xl font-semibold text-yellow-600">{orderData.pending}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">Completed</span>
                            <span className="text-xl font-semibold text-green-600">{orderData.completed}</span>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    whileHover={{ y: -5 }}
                    className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200"
                >
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-gray-700">Delivery Summary</h3>
                        <Truck className="w-8 h-8 text-green-500" />
                    </div>
                    <div className="space-y-3">
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">Delivered</span>
                            <span className="text-2xl font-bold text-green-600">{deliveryData.delivered}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">In Transit</span>
                            <span className="text-xl font-semibold text-blue-600">{deliveryData.inTransit}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">Pending</span>
                            <span className="text-xl font-semibold text-red-600">{deliveryData.pending}</span>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    whileHover={{ y: -5 }}
                    className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200"
                >
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-gray-700">Store Visitors</h3>
                        <Users className="w-8 h-8 text-purple-500" />
                    </div>
                    <div className="space-y-4">
                        <div>
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-gray-600">Total Visitors</span>
                                <span className="text-2xl font-bold text-gray-800">{visitorData.total.toLocaleString()}</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: '75%' }}
                                    transition={{ duration: 1 }}
                                    className="bg-purple-500 h-2 rounded-full"
                                />
                            </div>
                        </div>
                        <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                            <span className="text-gray-600">Today's Visitors</span>
                            <span className="text-xl font-semibold text-purple-600">{visitorData.today}</span>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    whileHover={{ y: -5 }}
                    className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200"
                >
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-gray-700">Store Progress</h3>
                        <TrendingUp className="w-8 h-8 text-orange-500" />
                    </div>
                    <div className="flex items-end h-32 space-x-1">
                        {monthlyProgress.map((value, index) => (
                            <motion.div
                                key={index}
                                initial={{ height: 0 }}
                                animate={{ height: `${value}%` }}
                                transition={{ duration: 0.5, delay: index * 0.05 }}
                                className="flex-1 bg-gradient-to-t from-orange-400 to-orange-300 rounded-t-lg"
                                style={{ height: `${value}%` }}
                            />
                        ))}
                    </div>
                    <p className="text-sm text-gray-600 mt-4 text-center">Monthly growth trend</p>
                </motion.div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200"
                >
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-bold text-gray-800">Product Stock Overview</h3>
                        <FiPackage className="w-6 h-6 text-gray-600" />
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-200">
                                    <th className="text-left py-3 px-4 text-gray-700 font-semibold">Product Name</th>
                                    <th className="text-left py-3 px-4 text-gray-700 font-semibold">Stock Quantity</th>
                                    <th className="text-left py-3 px-4 text-gray-700 font-semibold">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {stockData.map((product) => (
                                    <motion.tr
                                        key={product.id}
                                        whileHover={{ backgroundColor: 'rgba(249, 250, 251, 1)' }}
                                        className="border-b border-gray-100 last:border-0"
                                    >
                                        <td className="py-4 px-4 text-gray-800">{product.name}</td>
                                        <td className="py-4 px-4">
                                            <span className={`font-semibold ${product.stock > 20 ? 'text-green-600' :
                                                product.stock > 0 ? 'text-yellow-600' : 'text-red-600'
                                                }`}>
                                                {product.stock}
                                            </span>
                                        </td>
                                        <td className="py-4 px-4">
                                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${product.status === 'In Stock'
                                                ? 'bg-green-100 text-green-800'
                                                : product.status === 'Low Stock'
                                                    ? 'bg-yellow-100 text-yellow-800'
                                                    : 'bg-red-100 text-red-800'
                                                }`}>
                                                {product.status === 'Low Stock' && <AlertCircle className="w-4 h-4 mr-1" />}
                                                {product.status === 'Out of Stock' && <X className="w-4 h-4 mr-1" />}
                                                {product.status === 'In Stock' && <CheckCircle className="w-4 h-4 mr-1" />}
                                                {product.status}
                                            </span>
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                        {stockData.length === 0 && (
                            <div className="p-4 text-center text-gray-500">No products available in stock.</div>
                        )}
                    </div>
                </motion.div>

                <div className="space-y-8">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200"
                    >
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-bold text-gray-800">Calendar & Events</h3>
                            <button className="text-blue-600 text-sm font-bold hover:underline" onClick={() => window.location.href = '/store-dashboard/calendar'}>View Full Calendar</button>
                        </div>

                        <div className="flex flex-col md:flex-row gap-6">
                            <div className="flex-1">
                                <div className="space-y-4">
                                    {[
                                        { title: 'Summer Sale Launch', date: 'Jul 15', type: 'Promo' },
                                        { title: 'Inventory Restock', date: 'Jul 18', type: 'Stock' },
                                        { title: 'Team Meeting', date: 'Jul 22', type: 'Meeting' }
                                    ].map((event, i) => (
                                        <div key={i} className="flex items-center gap-4 p-3 rounded-xl bg-gray-50 border border-gray-100 hover:border-blue-200 transition-all cursor-pointer group">
                                            <div className="w-12 h-12 rounded-lg bg-white flex flex-col items-center justify-center border border-gray-100 shadow-sm">
                                                <span className="text-[10px] font-bold text-gray-500 uppercase">{event.date.split(' ')[0]}</span>
                                                <span className="text-sm font-black text-gray-800">{event.date.split(' ')[1]}</span>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h4 className="font-bold text-gray-800 text-sm truncate">{event.title}</h4>
                                                <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">{event.type}</span>
                                            </div>
                                            <button className="p-2 opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 hover:text-blue-600">
                                                <TrendingUp size={16} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                                <button className="w-full mt-4 py-3 rounded-xl border-2 border-dashed border-gray-200 text-gray-500 font-bold text-sm hover:border-blue-400 hover:text-blue-600 transition-all">
                                    + Add New Event
                                </button>
                            </div>

                            <div className="hidden sm:block w-48 shrink-0">
                                <div className="bg-blue-600 rounded-2xl p-4 text-white shadow-lg shadow-blue-600/20 text-center">
                                    <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-1">July 2026</p>
                                    <p className="text-4xl font-black mb-4">20</p>
                                    <div className="grid grid-cols-7 gap-1 text-[8px] font-black uppercase tracking-tighter opacity-80 mb-2">
                                        <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
                                    </div>
                                    <div className="grid grid-cols-7 gap-1">
                                        {[...Array(31)].map((_, i) => (
                                            <div key={i} className={`h-4 w-4 rounded-full flex items-center justify-center text-[8px] font-bold ${i + 1 === 20 ? 'bg-white text-blue-600' : 'hover:bg-white/20'}`}>
                                                {i + 1}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200"
                    >
                        <h3 className="text-xl font-bold text-gray-800 mb-6">Quick Stats</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-xl">
                                <div>
                                    <p className="text-gray-600 text-sm">Avg Order</p>
                                    <p className="text-xl font-bold text-gray-800">$124.50</p>
                                </div>
                            </div>
                            <div className="flex items-center justify-between p-4 bg-green-50 rounded-xl">
                                <div>
                                    <p className="text-gray-600 text-sm">Conv. Rate</p>
                                    <p className="text-xl font-bold text-gray-800">3.2%</p>
                                </div>
                            </div>
                            <div className="flex items-center justify-between p-4 bg-purple-50 rounded-xl">
                                <div>
                                    <p className="text-gray-600 text-sm">Returns</p>
                                    <p className="text-xl font-bold text-gray-800">2.1%</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

        </div>
    );
};

export default StoreHome;

