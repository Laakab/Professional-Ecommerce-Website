import React from 'react';
import { motion } from 'framer-motion';
import {
    ShoppingCart,
    Package,
    Truck,
    Users,
    Store,
    TrendingUp,
    Star
} from 'lucide-react';
import {
    LineChart,
    Line,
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
    ResponsiveContainer
} from 'recharts';

// Data for charts
const storeProgressData = [
    { month: 'Jan', sales: 4000, orders: 2400 },
    { month: 'Feb', sales: 3000, orders: 1398 },
    { month: 'Mar', sales: 2000, orders: 9800 },
    { month: 'Apr', sales: 2780, orders: 3908 },
    { month: 'May', sales: 1890, orders: 4800 },
    { month: 'Jun', sales: 2390, orders: 3800 },
];

const websiteProgressData = [
    { day: 'Mon', visitors: 4000, pageViews: 2400 },
    { day: 'Tue', visitors: 3000, pageViews: 1398 },
    { day: 'Wed', visitors: 2000, pageViews: 9800 },
    { day: 'Thu', visitors: 2780, pageViews: 3908 },
    { day: 'Fri', visitors: 1890, pageViews: 4800 },
    { day: 'Sat', visitors: 2390, pageViews: 3800 },
    { day: 'Sun', visitors: 3490, pageViews: 4300 },
];

const orderStatusData = [
    { name: 'Delivered', value: 400, color: '#10B981' },
    { name: 'Processing', value: 300, color: '#3B82F6' },
    { name: 'Pending', value: 300, color: '#F59E0B' },
    { name: 'Cancelled', value: 200, color: '#EF4444' },
];

const customers = [
    { id: 1, name: 'John Doe', email: 'john@example.com', orders: 12, spent: '$1,240', status: 'Active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', orders: 8, spent: '$890', status: 'Active' },
    { id: 3, name: 'Robert Johnson', email: 'robert@example.com', orders: 5, spent: '$560', status: 'Inactive' },
    { id: 4, name: 'Emily Davis', email: 'emily@example.com', orders: 15, spent: '$1,780', status: 'Active' },
    { id: 5, name: 'Michael Wilson', email: 'michael@example.com', orders: 3, spent: '$320', status: 'Active' },
];

const sellers = [
    { id: 1, name: 'Tech Store', email: 'tech@store.com', products: 45, revenue: '$12,450', rating: '4.8' },
    { id: 2, name: 'Fashion Hub', email: 'fashion@hub.com', products: 32, revenue: '$8,920', rating: '4.5' },
    { id: 3, name: 'Home Decor', email: 'home@decor.com', products: 28, revenue: '$7,430', rating: '4.7' },
    { id: 4, name: 'Sports Gear', email: 'sports@gear.com', products: 51, revenue: '$15,670', rating: '4.9' },
    { id: 5, name: 'Book World', email: 'books@world.com', products: 67, revenue: '$9,840', rating: '4.6' },
];

const delivery = [
    { id: 1, name: 'Alex Turner', phone: '+1 234 567 8901', completed: 45, rating: '4.9', status: 'Available' },
    { id: 2, name: 'Sarah Miller', phone: '+1 234 567 8902', completed: 32, rating: '4.7', status: 'Busy' },
    { id: 3, name: 'David Chen', phone: '+1 234 567 8903', completed: 28, rating: '4.8', status: 'Available' },
    { id: 4, name: 'Lisa Wong', phone: '+1 234 567 8904', completed: 51, rating: '4.9', status: 'Offline' },
    { id: 5, name: 'Mike Brown', phone: '+1 234 567 8905', completed: 67, rating: '4.6', status: 'Available' },
];

const stats = [
    { icon: ShoppingCart, label: 'Total Orders', value: '1,234', change: '+12%', color: 'bg-blue-500' },
    { icon: Package, label: 'Total Products', value: '8,456', change: '+8%', color: 'bg-green-500' },
    { icon: Users, label: 'Total Customers', value: '5,678', change: '+15%', color: 'bg-purple-500' },
    { icon: Truck, label: 'Deliveries', value: '1,089', change: '+5%', color: 'bg-orange-500' },
    { icon: Store, label: 'Active Stores', value: '456', change: '+3%', color: 'bg-red-500' },
    { icon: TrendingUp, label: 'Revenue', value: '$89,456', change: '+18%', color: 'bg-indigo-500' },
];

const AdminHome = () => {
    const [statsData, setStatsData] = React.useState(null);

    React.useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await fetch('/api/admin/stats');
                if (response.ok) {
                    const data = await response.json();
                    setStatsData(data);
                }
            } catch (error) {
                console.error('Fetch Stats Error:', error);
            }
        };
        fetchStats();
    }, []);

    const dynamicStats = [
        { icon: ShoppingCart, label: 'Total Orders', value: statsData?.orders?.toLocaleString() || '0', change: '+12%', color: 'bg-blue-500' },
        { icon: Package, label: 'Total Products', value: statsData?.products?.toLocaleString() || '0', change: '+8%', color: 'bg-green-500' },
        { icon: Users, label: 'Total Customers', value: statsData?.customers?.toLocaleString() || '0', change: '+15%', color: 'bg-purple-500' },
        { icon: Truck, label: 'Deliveries', value: statsData?.deliveries?.toLocaleString() || '0', change: '+5%', color: 'bg-orange-500' },
        { icon: Store, label: 'Active Stores', value: statsData?.sellers?.toLocaleString() || '0', change: '+3%', color: 'bg-red-500' },
        { icon: TrendingUp, label: 'Revenue', value: `$${statsData?.revenue?.toLocaleString() || '0'}`, change: '+18%', color: 'bg-indigo-500' },
    ];

    const dynamicCustomers = statsData?.recentCustomers || [];
    const dynamicSellers = statsData?.recentSellers || [];
    const dynamicDeliveries = statsData?.recentDeliveries || [];

    return (
        <>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
                {dynamicStats.map((stat, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
                                <h3 className="text-2xl font-bold text-gray-800 mt-2">{stat.value}</h3>
                                <p className="text-green-500 text-sm font-medium mt-1">{stat.change} from last month</p>
                            </div>
                            <div className={`${stat.color} p-3 rounded-full`}>
                                <stat.icon size={24} className="text-white" />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                {/* Store Progress Chart */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-semibold text-gray-800">Store Progress</h3>
                        <div className="flex items-center space-x-2">
                            <div className="flex items-center">
                                <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                                <span className="text-sm text-gray-600">Sales</span>
                            </div>
                            <div className="flex items-center">
                                <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                                <span className="text-sm text-gray-600">Orders</span>
                            </div>
                        </div>
                    </div>
                    <div className="h-72">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={storeProgressData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                <XAxis dataKey="month" stroke="#6b7280" />
                                <YAxis stroke="#6b7280" />
                                <Tooltip />
                                <Legend />
                                <Line
                                    type="monotone"
                                    dataKey="sales"
                                    stroke="#3b82f6"
                                    strokeWidth={2}
                                    dot={{ r: 4 }}
                                    activeDot={{ r: 6 }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="orders"
                                    stroke="#10b981"
                                    strokeWidth={2}
                                    dot={{ r: 4 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Website Progress Chart */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-6">Website Traffic</h3>
                    <div className="h-72">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={websiteProgressData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                <XAxis dataKey="day" stroke="#6b7280" />
                                <YAxis stroke="#6b7280" />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="visitors" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="pageViews" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Order Summary & Delivery Status */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                {/* Order Status Pie Chart */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-6">Order Status</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={orderStatusData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    dataKey="value"
                                >
                                    {orderStatusData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Delivery Summary */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-6">Delivery Summary</h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                            <div className="flex items-center">
                                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                                    <Truck className="text-blue-600" size={20} />
                                </div>
                                <div>
                                    <p className="font-medium text-gray-800">Pending Deliveries</p>
                                    <p className="text-sm text-gray-600">Today's deliveries</p>
                                </div>
                            </div>
                            <span className="text-2xl font-bold text-blue-600">23</span>
                        </div>

                        <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                            <div className="flex items-center">
                                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                                    <Package className="text-green-600" size={20} />
                                </div>
                                <div>
                                    <p className="font-medium text-gray-800">Delivered Today</p>
                                    <p className="text-sm text-gray-600">Successful deliveries</p>
                                </div>
                            </div>
                            <span className="text-2xl font-bold text-green-600">45</span>
                        </div>

                        <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
                            <div className="flex items-center">
                                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center mr-4">
                                    <Truck className="text-orange-600" size={20} />
                                </div>
                                <div>
                                    <p className="font-medium text-gray-800">In Transit</p>
                                    <p className="text-sm text-gray-600">On the way</p>
                                </div>
                            </div>
                            <span className="text-2xl font-bold text-orange-600">12</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tables Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Customers Table */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 lg:col-span-1">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-semibold text-gray-800">Recent Customers</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-200">
                                    <th className="text-left py-3 text-sm font-medium text-gray-600">Customer</th>
                                    <th className="text-left py-3 text-sm font-medium text-gray-600 text-right">Join Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {dynamicCustomers.map((customer) => (
                                    <tr key={customer._id} className="border-b border-gray-100 hover:bg-gray-50">
                                        <td className="py-3">
                                            <div className="flex items-center gap-3">
                                                {customer.profileImage ? (
                                                    <img src={customer.profileImage} alt="" className="w-8 h-8 rounded-full object-cover" />
                                                ) : (
                                                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">
                                                        {customer.fullName.charAt(0)}
                                                    </div>
                                                )}
                                                <div>
                                                    <p className="font-medium text-gray-800 text-sm">{customer.fullName}</p>
                                                    <p className="text-[10px] text-gray-500">{customer.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-3 text-right">
                                            <p className="text-xs text-gray-600">{new Date(customer.createdAt).toLocaleDateString()}</p>
                                        </td>
                                    </tr>
                                ))}
                                {dynamicCustomers.length === 0 && (
                                    <tr><td colSpan="2" className="text-center py-4 text-gray-500 text-sm">No customers found</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Sellers Table */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 lg:col-span-1">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-semibold text-gray-800">New Sellers</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-200">
                                    <th className="text-left py-3 text-sm font-medium text-gray-600">Store</th>
                                    <th className="text-left py-3 text-sm font-medium text-gray-600 text-right">Tax ID</th>
                                </tr>
                            </thead>
                            <tbody>
                                {dynamicSellers.map((seller) => (
                                    <tr key={seller._id} className="border-b border-gray-100 hover:bg-gray-50">
                                        <td className="py-3">
                                            <div>
                                                <p className="font-medium text-gray-800 text-sm">{seller.shopName || seller.fullName}</p>
                                                <p className="text-[10px] text-gray-500">{seller.email}</p>
                                            </div>
                                        </td>
                                        <td className="py-3 text-right">
                                            <span className="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600">
                                                {seller.taxNumber || 'N/A'}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                                {dynamicSellers.length === 0 && (
                                    <tr><td colSpan="2" className="text-center py-4 text-gray-500 text-sm">No sellers found</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Delivery Table */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 lg:col-span-1">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-semibold text-gray-800">Delivery Partners</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-200">
                                    <th className="text-left py-3 text-sm font-medium text-gray-600">Driver</th>
                                    <th className="text-left py-3 text-sm font-medium text-gray-600 text-right">Vehicle</th>
                                </tr>
                            </thead>
                            <tbody>
                                {dynamicDeliveries.map((driver) => (
                                    <tr key={driver._id} className="border-b border-gray-100 hover:bg-gray-50">
                                        <td className="py-3">
                                            <div>
                                                <p className="font-medium text-gray-800 text-sm">{driver.fullName}</p>
                                                <p className="text-[10px] text-gray-500">{driver.phone}</p>
                                            </div>
                                        </td>
                                        <td className="py-3 text-right">
                                            <span className="text-xs font-bold uppercase text-blue-600 bg-blue-50 px-2 py-1 rounded">
                                                {driver.vehicleType || 'N/A'}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                                {dynamicDeliveries.length === 0 && (
                                    <tr><td colSpan="2" className="text-center py-4 text-gray-500 text-sm">No drivers found</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
};

export default AdminHome;

