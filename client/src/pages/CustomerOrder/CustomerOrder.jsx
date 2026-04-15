import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Package,
    Calendar,
    MapPin,
    ChevronRight,
    Search,
    ShoppingBag,
    Truck,
    CheckCircle,
    XCircle,
    Clock,
    DollarSign,
    Filter
} from 'lucide-react';

const CustomerOrder = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [selectedOrder, setSelectedOrder] = useState(null);
    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        const fetchOrders = async () => {
            if (!user?._id) return;
            try {
                const response = await fetch(`/api/customer-order/customer/${user._id}`);
                const data = await response.json();
                if (data.success) {
                    setOrders(data.orders);
                }
            } catch (error) {
                console.error("Error fetching orders:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, [user?._id]);

    const getStatusColor = (status) => {
        switch (status?.toLowerCase()) {
            case 'completed': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
            case 'delivered': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
            case 'processing': return 'bg-blue-100 text-blue-700 border-blue-200';
            case 'pending': return 'bg-amber-100 text-amber-700 border-amber-200';
            case 'cancelled': return 'bg-red-100 text-red-700 border-red-200';
            default: return 'bg-gray-100 text-gray-700 border-gray-200';
        }
    };

    const getStatusIcon = (status) => {
        switch (status?.toLowerCase()) {
            case 'completed':
            case 'delivered': return <CheckCircle className="w-4 h-4" />;
            case 'processing': return <Truck className="w-4 h-4" />;
            case 'pending': return <Clock className="w-4 h-4" />;
            case 'cancelled': return <XCircle className="w-4 h-4" />;
            default: return <Package className="w-4 h-4" />;
        }
    };

    const filteredOrders = orders.filter(order => {
        const matchesSearch = order.orderId.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = filterStatus === 'all' || order.paymentInfo?.status?.toLowerCase() === filterStatus.toLowerCase(); // Assuming paymentInfo.status or dedicated order status
        return matchesSearch && matchesStatus;
    });

    const OrderCard = ({ order }) => (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden"
        >
            <div className="p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                        <div className="flex items-center gap-3 mb-1">
                            <span className="font-mono text-sm text-gray-500">#{order.orderId}</span>
                            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border flex items-center gap-1.5 ${getStatusColor(order.status || 'Pending')}`}>
                                {getStatusIcon(order.status || 'Pending')}
                                {order.status || 'Pending'}
                            </span>
                        </div>
                        <div className="flex items-center text-sm text-gray-500 gap-4 mt-2">
                            <span className="flex items-center gap-1.5">
                                <Calendar className="w-4 h-4" />
                                {new Date(order.createdAt).toLocaleDateString()}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <Clock className="w-4 h-4" />
                                {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                        </div>
                    </div>

                    <div className="text-right">
                        <p className="text-sm text-gray-500 mb-1">Total Amount</p>
                        <p className="text-2xl font-bold text-gray-900 flex items-center justify-end">
                            <span className="text-sm font-normal text-gray-400 mr-1">$</span>
                            {(order.totals?.total || 0).toFixed(2)}
                        </p>
                    </div>
                </div>

                {/* Items Preview */}
                <div className="bg-gray-50 rounded-xl p-4 mb-4">
                    <p className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
                        <ShoppingBag className="w-4 h-4" />
                        Order Items ({order.items?.length || 0})
                    </p>
                    <div className="space-y-3">
                        {order.items?.map((item, idx) => (
                            <div key={idx} className="flex justify-between items-center text-sm">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center overflow-hidden">
                                        <img
                                            src={item.image || "https://via.placeholder.com/50"}
                                            alt={item.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900 line-clamp-1">{item.name}</p>
                                        <p className="text-gray-500 text-xs">Qty: {item.quantity}</p>
                                    </div>
                                </div>
                                <span className="font-medium text-gray-900">${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>
                </div>


                <div className="flex items-center justify-between border-t border-gray-100 pt-4 mt-4">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                        <MapPin className="w-4 h-4" />
                        <span className="truncate max-w-[200px]">{order.shippingInfo?.address}, {order.shippingInfo?.city}</span>
                    </div>
                    <button
                        onClick={() => setSelectedOrder(order)}
                        className="flex items-center text-blue-600 hover:text-blue-700 font-medium text-sm hover:underline"
                    >
                        View Details <ChevronRight className="w-4 h-4 ml-1" />
                    </button>
                </div>
            </div>
        </motion.div>
    );

    return (
        <>
            <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">

                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>
                            <p className="text-gray-500 mt-1">Track and manage your recent purchases</p>
                        </div>

                        <div className="flex items-center gap-3 bg-white p-2 rounded-xl border border-gray-200 shadow-sm">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search Order ID..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="pl-9 pr-4 py-2 rounded-lg bg-gray-50 border-transparent focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all w-full md:w-64 text-sm"
                                />
                            </div>
                            <div className="h-6 w-px bg-gray-200 mx-1" />
                            <select
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                className="bg-transparent text-sm font-medium text-gray-700 outline-none cursor-pointer hover:text-blue-600"
                            >
                                <option value="all">All Status</option>
                                <option value="processing">Processing</option>
                                <option value="shipped">Shipped</option>
                                <option value="delivered">Delivered</option>
                                <option value="cancelled">Cancelled</option>
                            </select>
                            <Filter className="w-4 h-4 text-gray-400 mr-1" />
                        </div>
                    </div>


                    {loading ? (
                        <div className="space-y-4">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="bg-white rounded-2xl h-48 animate-pulse shadow-sm" />
                            ))}
                        </div>
                    ) : filteredOrders.length === 0 ? (
                        <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-sm">
                            <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Package className="w-10 h-10 text-blue-500" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">No orders found</h3>
                            <p className="text-gray-500 mb-8 max-w-sm mx-auto">Looks like you haven't placed any orders yet. Start shopping to find great deals!</p>
                            <button className="px-8 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
                                Start Shopping
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {filteredOrders.map((order) => (
                                <OrderCard key={order._id || order.id} order={order} />
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <AnimatePresence>
                {selectedOrder && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedOrder(null)}
                            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
                        >
                            <div className="sticky top-0 bg-white border-b border-gray-100 p-6 flex items-center justify-between z-10">
                                <div>
                                    <h2 className="text-xl font-bold text-gray-900">Order Details</h2>
                                    <p className="text-sm text-gray-500 font-mono">#{selectedOrder.orderId}</p>
                                </div>
                                <button
                                    onClick={() => setSelectedOrder(null)}
                                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                                >
                                    <XCircle className="w-6 h-6 text-gray-400" />
                                </button>
                            </div>

                            <div className="p-6 space-y-8">

                                <div className="bg-gray-50 rounded-xl p-6">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className={`p-3 rounded-full ${getStatusColor(selectedOrder.status)} bg-opacity-20`}>
                                            {getStatusIcon(selectedOrder.status)}
                                        </div>
                                        <div>
                                            <p className="font-semibold text-gray-900">Order Status</p>
                                            <p className="text-sm text-gray-600 capitalize">{selectedOrder.status || 'Pending'}</p>
                                        </div>
                                    </div>

                                    <div className="relative pl-4 border-l-2 border-gray-200 space-y-6">
                                        <div className="relative">
                                            <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-blue-500 ring-4 ring-white" />
                                            <p className="text-sm font-medium text-gray-900">Order Placed</p>
                                            <p className="text-xs text-gray-500">{new Date(selectedOrder.createdAt).toLocaleString()}</p>
                                        </div>
                                        {/* You can add more timeline steps here if available in your data */}
                                    </div>
                                </div>


                                <div>
                                    <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                                        <ShoppingBag className="w-5 h-5 text-blue-500" />
                                        Items Purchased
                                    </h3>
                                    <div className="space-y-4">
                                        {selectedOrder.items?.map((item, idx) => (
                                            <div key={idx} className="flex gap-4 p-4 bg-white border border-gray-100 rounded-xl hover:shadow-sm transition-shadow">
                                                <div className="w-16 h-16 rounded-lg bg-gray-50 flex items-center justify-center overflow-hidden border border-gray-200">
                                                    <img
                                                        src={item.image || "https://via.placeholder.com/64"}
                                                        alt={item.name}
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                                <div className="flex-1">
                                                    <div className="flex justify-between items-start">
                                                        <h4 className="font-medium text-gray-900 line-clamp-2">{item.name}</h4>
                                                        <p className="font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                                                    </div>
                                                    <p className="text-sm text-gray-500 mt-1">
                                                        {item.quantity} x ${item.price.toFixed(2)}
                                                    </p>
                                                    {item.sellerId && (
                                                        <p className="text-xs text-blue-500 mt-2 bg-blue-50 inline-block px-2 py-1 rounded">
                                                            Seller ID: {item.sellerId}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>


                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="bg-white border border-gray-100 rounded-xl p-5">
                                        <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                                            <DollarSign className="w-5 h-5 text-emerald-500" />
                                            Payment Info
                                        </h3>
                                        <div className="space-y-2 text-sm">
                                            <div className="flex justify-between">
                                                <span className="text-gray-500">Method</span>
                                                <span className="font-medium">{selectedOrder.paymentInfo?.method || 'N/A'}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-gray-500">Status</span>
                                                <span className={`font-medium ${selectedOrder.paymentInfo?.status === 'Completed' ? 'text-emerald-600' : 'text-amber-600'}`}>
                                                    {selectedOrder.paymentInfo?.status || 'Pending'}
                                                </span>
                                            </div>
                                            {selectedOrder.paymentInfo?.transactionId && (
                                                <div className="flex justify-between">
                                                    <span className="text-gray-500">Transaction ID</span>
                                                    <span className="font-mono text-xs">{selectedOrder.paymentInfo.transactionId}</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="bg-white border border-gray-100 rounded-xl p-5">
                                        <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                                            <Truck className="w-5 h-5 text-purple-500" />
                                            Shipping Details
                                        </h3>
                                        <div className="text-sm space-y-1 text-gray-600">
                                            <p className="font-medium text-gray-900">{user?.fullName || user?.name}</p>
                                            <p>{selectedOrder.shippingInfo?.address}</p>
                                            <p>{selectedOrder.shippingInfo?.city}, {selectedOrder.shippingInfo?.zip}</p>
                                            <p>{selectedOrder.shippingInfo?.country}</p>
                                        </div>
                                    </div>
                                </div>


                                <div className="border-t border-gray-100 pt-6">
                                    <h3 className="font-bold text-gray-900 mb-4">Order Summary</h3>
                                    <div className="space-y-3 text-sm">
                                        <div className="flex justify-between text-gray-600">
                                            <span>Subtotal</span>
                                            <span>${(selectedOrder.totals?.subtotal || 0).toFixed(2)}</span>
                                        </div>
                                        <div className="flex justify-between text-gray-600">
                                            <span>Discount</span>
                                            <span className="text-emerald-600">-${(selectedOrder.totals?.discount || 0).toFixed(2)}</span>
                                        </div>
                                        <div className="flex justify-between text-gray-600">
                                            <span>Delivery Fee</span>
                                            <span>${(selectedOrder.totals?.deliveryCost || 0).toFixed(2)}</span>
                                        </div>
                                        <div className="flex justify-between text-gray-600">
                                            <span>Tax</span>
                                            <span>${(selectedOrder.totals?.tax || 0).toFixed(2)}</span>
                                        </div>
                                        <div className="flex justify-between text-lg font-bold text-gray-900 border-t border-gray-100 pt-3 mt-3">
                                            <span>Total</span>
                                            <span>${(selectedOrder.totals?.total || 0).toFixed(2)}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
};

export default CustomerOrder;
