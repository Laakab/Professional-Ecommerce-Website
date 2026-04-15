import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, User, Mail, Phone, Truck, Clock, ShieldCheck, MapPin } from 'lucide-react';

const DeliverRequest = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

    useEffect(() => {
        fetchRequests();
    }, []);

    const fetchRequests = async () => {
        try {
            const response = await fetch('/api/admin/user-requests?role=delivery');
            const data = await response.json();
            if (response.ok) {
                setRequests(data);
            }
        } catch (error) {
            console.error("Error fetching requests:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleAction = async (requestId, action) => {
        try {
            const response = await fetch(`/api/admin/user-requests/${action}/${requestId}`, {
                method: 'POST',
            });
            const data = await response.json();
            if (response.ok) {
                showToast(data.message, 'success');
                setRequests(requests.filter(req => req._id !== requestId));
            } else {
                showToast(data.message, 'error');
            }
        } catch (error) {
            showToast("An error occurred", 'error');
        }
    };

    const showToast = (message, type = 'success') => {
        setToast({ show: true, message, type });
        setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
    };

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                        <Truck className="text-purple-600" />
                        Delivery Signup Requests
                    </h1>
                    <p className="text-gray-600">Review and approve new delivery partners</p>
                </div>
                <div className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full font-bold">
                    {requests.length} Pending
                </div>
            </div>

            <AnimatePresence>
                {toast.show && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 ${toast.type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
                            }`}
                    >
                        {toast.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                        <span>{toast.message}</span>
                    </motion.div>
                )}
            </AnimatePresence>

            {loading ? (
                <div className="flex justify-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
                </div>
            ) : requests.length === 0 ? (
                <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-gray-100">
                    <ShieldCheck className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-800">No Pending Requests</h3>
                    <p className="text-gray-500 mt-2">All delivery partner requests have been processed.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {requests.map((request) => (
                        <motion.div
                            key={request._id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
                        >
                            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-4">
                                <h3 className="text-white font-bold text-lg truncate">{request.fullName}</h3>
                                <p className="text-purple-100 text-xs flex items-center gap-1 mt-1">
                                    <Clock size={12} /> {new Date(request.createdAt).toLocaleDateString()}
                                </p>
                            </div>
                            <div className="p-5 space-y-4">
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                                        <Mail size={16} className="text-purple-500" />
                                        <span className="truncate">{request.email}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                                        <Phone size={16} className="text-purple-500" />
                                        <span>{request.phone}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                                        <Truck size={16} className="text-purple-500" />
                                        <span className="font-bold text-gray-800">{request.vehicleType}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                                        <MapPin size={16} className="text-purple-500" />
                                        <span className="text-xs">{request.deliveryArea}</span>
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-gray-50 grid grid-cols-2 gap-3">
                                    <button
                                        onClick={() => handleAction(request._id, 'accept')}
                                        className="bg-green-600 hover:bg-green-700 text-white py-2 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
                                    >
                                        <CheckCircle size={18} />
                                        Accept
                                    </button>
                                    <button
                                        onClick={() => handleAction(request._id, 'reject')}
                                        className="bg-red-50 hover:bg-red-100 text-red-600 py-2 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
                                    >
                                        <XCircle size={18} />
                                        Reject
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default DeliverRequest;
