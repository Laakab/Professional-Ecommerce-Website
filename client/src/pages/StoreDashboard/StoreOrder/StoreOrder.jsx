import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Package,
    Truck,
    User,
    MapPin,
    Clock,
    CheckCircle,
    XCircle,
    ChevronRight,
    Search,
    Filter,
    RefreshCw,
    ExternalLink,
    Phone,
    Mail,
    AlertCircle
} from 'lucide-react';

const StoreOrder = () => {
    const [orders, setOrders] = useState([]);
    const [deliveryBoys, setDeliveryBoys] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [showAssignModal, setShowAssignModal] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const user = JSON.parse(localStorage.getItem('user'));
            if (!user) return;

            const [ordersRes, deliveryRes] = await Promise.all([
                fetch(`/api/seller/orders?sellerId=${user._id}`),
                fetch('/api/seller/delivery-boys')
            ]);

            const ordersData = await ordersRes.json();
            const deliveryData = await deliveryRes.json();

            if (ordersRes.ok) setOrders(ordersData);
            if (deliveryRes.ok) setDeliveryBoys(deliveryData);
        } catch (error) {
            console.error("Error fetching store orders:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleAssign = async (deliveryId) => {
        try {
            const user = JSON.parse(localStorage.getItem('user'));
            const response = await fetch('/api/seller/assign-delivery', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    orderId: selectedOrder._id,
                    deliveryId,
                    sellerId: user._id
                })
            });

            if (response.ok) {
                setShowAssignModal(false);
                fetchData(); // Refresh list
                alert("Order assigned successfully!");
            } else {
                const data = await response.json();
                alert(data.message || "Failed to assign order");
            }
        } catch (error) {
            console.error("Error assigning order:", error);
        }
    };

    const filteredOrders = orders.filter(order => {
        const matchesSearch = order.orderId.toLowerCase().includes(searchQuery.toLowerCase()) ||
            order.shippingInfo?.fullName.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = filterStatus === 'all' || order.status === filterStatus;
        return matchesSearch && matchesStatus;
    });

    const getStatusColor = (status) => {
        switch (status) {
            case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'processed': return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'shipped': return 'bg-purple-100 text-purple-800 border-purple-200';
            case 'out_for_delivery': return 'bg-indigo-100 text-indigo-800 border-indigo-200';
            case 'delivered': return 'bg-green-100 text-green-800 border-green-200';
            case 'cancelled': return 'bg-red-100 text-red-800 border-red-200';
            default: return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    return (
        <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Manage Store Orders</h1>
                    <p className="text-gray-500 text-sm">Review incoming orders and assign delivery personnel.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={fetchData}
                        className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200"
                    >
                        <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
                    </button>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search orders..."
                            className="pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 w-full md:w-64"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2">
                {['all', 'pending', 'processed', 'shipped', 'out_for_delivery', 'delivered', 'cancelled'].map(status => (
                    <button
                        key={status}
                        onClick={() => setFilterStatus(status)}
                        className={`px-4 py-1.5 rounded-full text-xs font-bold border capitalize transition-all ${filterStatus === status
                            ? 'bg-amber-600 text-white border-amber-600'
                            : 'bg-white text-gray-600 border-gray-200 hover:border-amber-300'
                            }`}
                    >
                        {status.replace(/_/g, ' ')}
                    </button>
                ))}
            </div>

            {/* Orders Table/List */}
            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="bg-gray-100 rounded-2xl h-64 animate-pulse"></div>
                    ))}
                </div>
            ) : filteredOrders.length === 0 ? (
                <div className="text-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                    <Package size={48} className="mx-auto text-gray-300 mb-4" />
                    <h3 className="text-lg font-bold text-gray-900">No Orders Found</h3>
                    <p className="text-gray-500">Orders placed for your products will appear here.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                    {filteredOrders.map((order) => (
                        <motion.div
                            key={order._id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow"
                        >
                            <div className="p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="font-mono font-bold text-gray-900">#{order.orderId}</span>
                                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border uppercase ${getStatusColor(order.status)}`}>
                                                {order.status.replace(/_/g, ' ')}
                                            </span>
                                        </div>
                                        <div className="flex items-center text-xs text-gray-500">
                                            <Clock size={12} className="mr-1" />
                                            {new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString()}
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-lg font-bold text-gray-900">${order.totals?.total?.toFixed(2)}</div>
                                        <div className="text-xs text-gray-500">{order.items?.length} Items</div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    {/* Customer Info */}
                                    <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                                        <div className="w-8 h-8 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center font-bold text-sm">
                                            {order.shippingInfo?.fullName?.charAt(0)}
                                        </div>
                                        <div>
                                            <div className="text-sm font-bold text-gray-900">{order.shippingInfo?.fullName}</div>
                                            <div className="text-xs text-gray-500 flex items-center gap-1">
                                                <MapPin size={10} />
                                                {order.shippingInfo?.city}, {order.shippingInfo?.address}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Items Preview */}
                                    <div className="space-y-2">
                                        {order.items.slice(0, 2).map((item, idx) => (
                                            <div key={idx} className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded border border-gray-100 overflow-hidden bg-gray-50 flex-shrink-0">
                                                    <img src={item.image} alt="" className="w-full h-full object-cover" />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <div className="text-xs font-bold text-gray-900 truncate">{item.name}</div>
                                                    <div className="text-[10px] text-gray-500">Qty: {item.quantity} × ${item.price}</div>
                                                </div>
                                            </div>
                                        ))}
                                        {order.items.length > 2 && (
                                            <div className="text-[10px] text-amber-600 font-bold ml-13">
                                                + {order.items.length - 2} more items
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="mt-6 flex items-center gap-2">
                                    {!order.deliveryBoyId ? (
                                        <button
                                            onClick={() => {
                                                setSelectedOrder(order);
                                                setShowAssignModal(true);
                                            }}
                                            className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-amber-600 text-white rounded-xl font-bold text-sm hover:bg-amber-700 transition-colors shadow-lg shadow-amber-200"
                                        >
                                            <Truck size={16} />
                                            Assign Delivery
                                        </button>
                                    ) : (
                                        <div className="flex-1 flex items-center justify-between p-2.5 bg-green-50 border border-green-100 rounded-xl">
                                            <div className="flex items-center gap-2">
                                                <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center">
                                                    <CheckCircle size={14} />
                                                </div>
                                                <span className="text-xs font-bold text-green-700">Assigned</span>
                                            </div>
                                            <button
                                                onClick={() => {
                                                    setSelectedOrder(order);
                                                    setShowAssignModal(true);
                                                }}
                                                className="text-xs text-blue-600 font-bold hover:underline"
                                            >
                                                Change
                                            </button>
                                        </div>
                                    )}
                                    <button className="p-2.5 border border-gray-200 rounded-xl text-gray-500 hover:bg-gray-50">
                                        <ExternalLink size={18} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}

            {/* Assignment Modal */}
            <AnimatePresence>
                {showAssignModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                            onClick={() => setShowAssignModal(false)}
                        />
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden"
                        >
                            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                                <div>
                                    <h2 className="text-xl font-bold text-gray-900">Assign Delivery</h2>
                                    <p className="text-xs text-gray-500">Order #{selectedOrder?.orderId}</p>
                                </div>
                                <button onClick={() => setShowAssignModal(false)} className="p-2 hover:bg-white rounded-full shadow-sm">
                                    <XCircle size={20} className="text-gray-400" />
                                </button>
                            </div>

                            <div className="max-h-[60vh] overflow-y-auto p-4 space-y-3">
                                <h3 className="text-xs font-bold text-gray-400 uppercase ml-2 tracking-wider">Available Drivers Near By</h3>
                                {deliveryBoys.length === 0 ? (
                                    <div className="text-center py-6 text-gray-500 text-sm">
                                        No active delivery partners available.
                                    </div>
                                ) : (
                                    deliveryBoys.map(boy => (
                                        <motion.div
                                            key={boy._id}
                                            whileHover={{ x: 5 }}
                                            className="p-4 rounded-2xl border border-gray-100 flex items-center justify-between hover:border-amber-300 hover:bg-amber-50/30 transition-all cursor-pointer group"
                                            onClick={() => handleAssign(boy._id)}
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className="relative">
                                                    <div className="w-12 h-12 bg-gray-200 rounded-2xl overflow-hidden border-2 border-white shadow-sm">
                                                        {boy.profileImage ? (
                                                            <img src={boy.profileImage} alt="" className="w-full h-full object-cover" />
                                                        ) : (
                                                            <div className="w-full h-full flex items-center justify-center bg-amber-100 text-amber-600 font-bold">
                                                                {boy.fullName?.charAt(0)}
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                                                </div>
                                                <div>
                                                    <div className="text-sm font-bold text-gray-900 group-hover:text-amber-700 transition-colors uppercase">{boy.fullName}</div>
                                                    <div className="text-[10px] text-gray-500 flex items-center gap-1.5 mt-0.5">
                                                        <MapPin size={10} className="text-amber-600" />
                                                        <span className="font-bold">Delivery Area:</span> {boy.deliveryArea || "All Areas"}
                                                    </div>
                                                    <div className="text-[10px] text-gray-400 flex items-center gap-1.5">
                                                        <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
                                                        <span className="font-bold">Location:</span> {boy.address}
                                                    </div>
                                                    <div className="flex gap-2 mt-2">
                                                        <span className="text-[9px] px-1.5 py-0.5 bg-gray-100 text-gray-600 rounded font-bold uppercase border border-gray-200">
                                                            {boy.vehicleType}
                                                        </span>
                                                        <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase border ${boy.status === 'active' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-gray-50 text-gray-500 border-gray-100'}`}>
                                                            {boy.status || 'Active'}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="h-8 w-8 bg-gray-50 group-hover:bg-amber-100 rounded-full flex items-center justify-center transition-colors">
                                                <ChevronRight size={16} className="text-gray-400 group-hover:text-amber-600 transition-colors" />
                                            </div>
                                        </motion.div>
                                    ))
                                )}
                            </div>

                            <div className="p-4 bg-gray-50 border-t border-gray-100">
                                <div className="flex items-center gap-2 p-3 bg-blue-50 text-blue-700 rounded-xl text-xs">
                                    <AlertCircle size={14} />
                                    <span>Assignment will notify the driver immediately.</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default StoreOrder;
