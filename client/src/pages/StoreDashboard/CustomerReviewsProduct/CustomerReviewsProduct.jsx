import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, MessageSquare, ThumbsUp, Calendar, User, ShoppingBag, Loader2 } from 'lucide-react';

const CustomerReviewsProduct = () => {
    const [reviews, setReviews] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const currentUser = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        if (currentUser?.storeId) {
            fetchStoreReviews();
        } else {
            setIsLoading(false);
        }
    }, []);

    const fetchStoreReviews = async () => {
        try {
            setIsLoading(true);
            const response = await fetch(`/api/reviews/store/${currentUser.storeId}`);
            if (response.ok) {
                const data = await response.json();
                setReviews(data.data);
            }
        } catch (error) {
            console.error("Error fetching reviews:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const renderStars = (rating) => {
        return (
            <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill={i < rating ? "currentColor" : "none"} />
                ))}
            </div>
        );
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center p-20">
                <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden"
            >
                <div className="p-6 border-b border-gray-200">
                    <h2 className="text-xl font-bold text-gray-800">Product Reviews</h2>
                    <p className="text-sm text-gray-600">Monitor customer feedback on your products</p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-200 text-gray-600 text-sm">
                            <tr>
                                <th className="px-6 py-4 font-semibold uppercase">Product</th>
                                <th className="px-6 py-4 font-semibold uppercase">Customer</th>
                                <th className="px-6 py-4 font-semibold uppercase">Rating</th>
                                <th className="px-6 py-4 font-semibold uppercase">Review</th>
                                <th className="px-6 py-4 font-semibold uppercase">Stats</th>
                                <th className="px-6 py-4 font-semibold uppercase">Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {reviews.map((review) => (
                                <tr key={review._id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded bg-gray-100 overflow-hidden border">
                                                <img src={review.productId?.images?.[0] || 'https://via.placeholder.com/40'} alt="product" className="w-full h-full object-cover" />
                                            </div>
                                            <span className="font-medium text-gray-800 text-sm line-clamp-1">{review.productId?.name || 'Deleted Product'}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col">
                                            <span className="font-medium text-gray-800 text-sm">{review.customerId?.name || 'Anonymous'}</span>
                                            <span className="text-[10px] text-gray-500">{review.customerId?.email}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        {renderStars(review.rating)}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="max-w-xs">
                                            <p className="text-sm text-gray-700 line-clamp-2">{review.comment} {review.emoji}</p>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2 text-xs text-gray-500">
                                            <ThumbsUp size={12} /> {review.likes?.length || 0}
                                            <MessageSquare size={12} className="ml-2" /> {review.images?.length || 0} Photos
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-xs text-gray-500 whitespace-nowrap">
                                        {new Date(review.createdAt).toLocaleDateString()}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {reviews.length === 0 && (
                    <div className="p-20 text-center">
                        <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-gray-900">No Reviews Yet</h3>
                        <p className="text-gray-500">When customers review your products, they will appear here.</p>
                    </div>
                )}
            </motion.div>
        </div>
    );
};

export default CustomerReviewsProduct;
