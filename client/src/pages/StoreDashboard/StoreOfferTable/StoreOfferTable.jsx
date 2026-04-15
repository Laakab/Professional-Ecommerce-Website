import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Tag, Edit, Trash2, Plus, Percent, Loader2 } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const OfferTable = () => {
    const [offers, setOffers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchOffers();
    }, []);

    const fetchOffers = async () => {
        try {
            setIsLoading(true);
            const user = JSON.parse(localStorage.getItem('user'));
            const response = await fetch(`/api/seller/offers?sellerId=${user?._id}`);
            if (!response.ok) throw new Error('Failed to fetch offers');
            const data = await response.json();
            setOffers(data);
            setError(null);
        } catch (err) {
            console.error('Fetch Offers Error:', err);
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this offer?')) return;
        try {
            const response = await fetch(`/api/seller/offers/${id}`, {
                method: 'DELETE',
            });
            if (response.ok) {
                setOffers(offers.filter(o => o._id !== id));
            } else {
                alert('Failed to delete offer');
            }
        } catch (err) {
            console.error('Delete Offer Error:', err);
            alert('Error deleting offer');
        }
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center p-20">
                <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
        >
            <div className="p-6 border-b border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-xl font-bold text-gray-800">My Offers</h2>
                    <p className="text-sm text-gray-600">Manage your promotional discounts</p>
                </div>
                <NavLink
                    to="/store-dashboard/add-offer"
                    className="flex items-center justify-center gap-2 px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
                >
                    <Plus size={18} />
                    <span>Add New Offer</span>
                </NavLink>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-200 text-gray-600 text-sm">
                        <tr>
                            <th className="px-6 py-4 font-semibold uppercase">Image</th>
                            <th className="px-6 py-4 font-semibold uppercase">Offer Title</th>
                            <th className="px-6 py-4 font-semibold uppercase">Coupon Code</th>
                            <th className="px-6 py-4 font-semibold uppercase">Discount</th>
                            <th className="px-6 py-4 font-semibold uppercase">Status</th>
                            <th className="px-6 py-4 font-semibold uppercase text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {offers.map((offer) => (
                            <tr key={offer._id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="w-16 h-12 bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
                                        {offer.image ? (
                                            <img
                                                src={offer.image}
                                                alt={offer.title}
                                                className="w-full h-full object-cover"
                                                onError={(e) => { e.target.onerror = null; e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-gray-400">
                                                <Tag size={20} />
                                            </div>
                                        )}
                                    </div>
                                </td>
                                <td className="px-6 py-4 font-medium text-gray-800">{offer.title}</td>
                                <td className="px-6 py-4">
                                    <span className="px-3 py-1 bg-amber-50 text-amber-700 rounded border border-amber-100 font-mono font-bold">
                                        {offer.couponCode || 'N/A'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-gray-800 font-semibold">{offer.discountPercentage}%</td>
                                <td className="px-6 py-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${offer.status === 'active'
                                        ? 'bg-green-100 text-green-700'
                                        : 'bg-gray-100 text-gray-700'
                                        }`}>
                                        {offer.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end gap-2">
                                        <NavLink
                                            to={`/store-dashboard/add-offer/${offer._id}`}
                                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                        >
                                            <Edit size={18} />
                                        </NavLink>
                                        <button
                                            onClick={() => handleDelete(offer._id)}
                                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {offers.length === 0 && (
                    <div className="p-10 text-center text-gray-500">
                        No active offers. Launch a campaign today!
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export default OfferTable;

