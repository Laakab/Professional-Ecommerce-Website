import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Package,
    Clock,
    Calendar,
    DollarSign,
    AlertCircle,
    CheckCircle,
    XCircle,
    MapPin,
    Phone,
    Mail,
    RefreshCw
} from 'lucide-react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const AssignedDeliveries = () => {
    const [assignedOrders, setAssignedOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchAssignedOrders = async () => {
        try {
            const user = JSON.parse(localStorage.getItem('user'));
            if (!user) return;
            const response = await fetch(`/api/delivery/assigned?deliveryBoyId=${user._id}`);
            const data = await response.json();
            if (response.ok) {
                setAssignedOrders(data);
            }
        } catch (error) {
            console.error("Error fetching assigned orders:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAssignedOrders();
    }, []);

    const handleComplete = async (orderId) => {
        try {
            const user = JSON.parse(localStorage.getItem('user'));
            if (!user) return alert("User not found. Please login again.");

            const response = await fetch(`/api/delivery/update-status/${orderId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    status: 'delivered',
                    deliveryBoyId: user._id
                })
            });
            if (response.ok) {
                fetchAssignedOrders(); // Refresh list
            }
        } catch (error) {
            console.error("Error updating status:", error);
        }
    };

    const handleCancel = async (orderId) => {
        if (!window.confirm("Are you sure you want to cancel this delivery?")) return;
        try {
            const user = JSON.parse(localStorage.getItem('user'));
            const response = await fetch(`/api/delivery/update-status/${orderId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    status: 'processed',
                    deliveryBoyId: null // Reset delivery boy assignment
                })
            });
            if (response.ok) {
                fetchAssignedOrders();
            }
        } catch (error) {
            console.error("Error cancelling delivery:", error);
        }
    };


    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'high': return 'bg-red-100 text-red-800 border-red-200';
            case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'low': return 'bg-green-100 text-green-800 border-green-200';
            default: return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900">Assigned Deliveries</h2>
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors">
                    <RefreshCw size={18} />
                    Refresh
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {assignedOrders.map((order) => (
                    <motion.div
                        key={order._id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
                    >
                        <div className="p-6">
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <div className="flex items-center mb-2">
                                        <span className="font-mono font-bold text-gray-900 text-lg">{order.orderId}</span>
                                        <span className={`ml-3 px-3 py-1 rounded-full text-xs font-bold border ${getPriorityColor('medium')}`}>
                                            MEDIUM
                                        </span>
                                    </div>
                                    <div className="flex items-center text-sm text-gray-600">
                                        <Clock size={14} className="mr-2" />
                                        Placed at: {new Date(order.createdAt).toLocaleTimeString()}
                                    </div>
                                </div>
                            </div>

                            <div className="p-4 bg-gray-50 rounded-xl mb-6">
                                <div className="flex items-start gap-3 mb-4">
                                    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                                        {order.shippingInfo?.fullName?.charAt(0) || 'U'}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900">{order.shippingInfo?.fullName}</h4>
                                        <p className="text-sm text-gray-600">{order.shippingInfo?.phone}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <FaMapMarkerAlt className="text-red-500 mt-1" />
                                    <p className="text-sm text-gray-600 whitespace-pre-line">
                                        {order.shippingInfo?.address}, {order.shippingInfo?.city}
                                    </p>
                                </div>
                            </div>

                            <div className="mb-6">
                                <h5 className="text-sm font-semibold text-gray-700 mb-2">Order Items</h5>
                                <div className="space-y-2 max-h-32 overflow-y-auto pr-1 custom-scrollbar">
                                    {order.items?.map((item, index) => (
                                        <div key={index} className="flex justify-between text-sm text-gray-600 bg-gray-50 p-2 rounded-lg">
                                            <span className="truncate flex-1 mr-2">{item.name} <span className="text-xs text-gray-500 font-bold">x{item.quantity}</span></span>
                                            <span className="font-medium whitespace-nowrap">${item.price}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="flex justify-between text-sm font-bold text-gray-900 pt-2 mt-2 border-t border-gray-100">
                                    <span>Total Amount</span>
                                    <span>${order.totals?.total?.toFixed(2)}</span>
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <button
                                    onClick={() => handleComplete(order._id)}
                                    className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700 transition-colors"
                                >
                                    <CheckCircle size={18} />
                                    Complete
                                </button>
                                <button
                                    onClick={() => handleCancel(order._id)}
                                    className="px-4 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50"
                                >
                                    <XCircle size={18} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
                {assignedOrders.length === 0 && !loading && (
                    <div className="lg:col-span-2 text-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 w-full">
                        <Package size={48} className="mx-auto text-gray-300 mb-4" />
                        <h3 className="text-xl font-bold text-gray-900">No Assigned Deliveries</h3>
                        <p className="text-gray-500">You're all caught up! New orders will appear here.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AssignedDeliveries;
