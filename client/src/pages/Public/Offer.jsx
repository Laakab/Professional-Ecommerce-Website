import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Tag, Copy, Sparkles, Clock, CheckCircle, ChevronRight, Gift } from 'lucide-react';

const Offer = () => {
    const [offers, setOffers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [copiedCode, setCopiedCode] = useState(null);

    const getImageUrl = (path) => {
        if (!path) return "https://via.placeholder.com/800";
        if (path.startsWith('http')) return path;
        return `${window.location.origin.replace('5173', '5000')}${path.startsWith('/') ? '' : '/'}${path}`;
    };

    const copyToClipboard = (code) => {
        navigator.clipboard.writeText(code);
        setCopiedCode(code);
        setTimeout(() => setCopiedCode(null), 2000);
    };

    useEffect(() => {
        const fetchOffers = async () => {
            try {
                const response = await fetch('/api/auth/offers');
                if (response.ok) {
                    const data = await response.json();
                    setOffers(data);
                }
            } catch (error) {
                console.error("Error fetching offers:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchOffers();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-50 text-emerald-600 rounded-full text-sm font-bold mb-4"
                    >
                        <Gift size={16} />
                        EXCLUSIVE DEALS & DISCOUNTS
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4"
                    >
                        Marketplace Offers
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-gray-600 max-w-2xl mx-auto"
                    >
                        Save big with our curated collection of active promo codes and special category discounts.
                    </motion.p>
                </div>

                {/* Offers Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {offers.map((offer, index) => (
                        <motion.div
                            key={offer._id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm relative overflow-hidden group hover:shadow-2xl transition-all duration-500"
                        >
                            {/* Decorative Elements */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-bl-[5rem] -mr-8 -mt-8 group-hover:bg-emerald-100 transition-colors duration-500" />
                            <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-gray-50 rounded-full" />
                            <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-gray-50 rounded-full" />

                            <div className="relative z-10">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="w-16 h-16 bg-white rounded-2xl shadow-inner border border-gray-50 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                                        🎁
                                    </div>
                                    <div className="bg-emerald-500 text-white px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase shadow-lg shadow-emerald-200">
                                        {offer.discountPercentage || 25}% OFF
                                    </div>
                                </div>

                                <h3 className="text-2xl font-black text-gray-900 mb-2 leading-tight">
                                    {offer.title}
                                </h3>
                                <p className="text-gray-500 text-sm mb-6 line-clamp-2">
                                    {offer.description || `Special discount on ${offer.title} category. Applicable on all products in this range.`}
                                </p>

                                <div className="space-y-4 mb-8">
                                    <div className="flex items-center gap-2 text-gray-600 text-xs font-bold">
                                        <Clock size={14} className="text-emerald-500" />
                                        EXPIRING: {new Date(offer.endDate).toLocaleDateString()}
                                    </div>
                                </div>

                                {/* Coupon Code Box */}
                                <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-3xl p-5 mb-4 group/coupon relative overflow-hidden">
                                    <div className="relative z-10 flex items-center justify-between">
                                        <div>
                                            <p className="text-[10px] uppercase font-black text-gray-400 mb-1">Promo Code</p>
                                            <p className="font-mono text-xl font-black text-gray-900 tracking-widest">
                                                {offer.couponCode || 'SALE2024'}
                                            </p>
                                        </div>
                                        <motion.button
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={() => copyToClipboard(offer.couponCode || 'SALE2024')}
                                            className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl font-bold text-sm transition-all ${copiedCode === (offer.couponCode || 'SALE2024')
                                                    ? 'bg-emerald-500 text-white'
                                                    : 'bg-white text-gray-900 border border-gray-200 hover:bg-gray-900 hover:text-white'
                                                }`}
                                        >
                                            {copiedCode === (offer.couponCode || 'SALE2024') ? (
                                                <><CheckCircle size={16} /> COPIED</>
                                            ) : (
                                                <><Copy size={16} /> COPY</>
                                            )}
                                        </motion.button>
                                    </div>
                                    <div className="absolute inset-0 bg-emerald-50 opacity-0 group-hover/coupon:opacity-100 transition-opacity pointer-events-none" />
                                </div>

                                <p className="text-[10px] text-center text-gray-400 font-medium">
                                    * Terms & conditions apply. Minimal cart value may be required.
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {offers.length === 0 && (
                    <div className="text-center py-20">
                        <Tag size={48} className="mx-auto text-gray-300 mb-4" />
                        <h3 className="text-xl font-bold text-gray-900 mb-2">No Active Offers</h3>
                        <p className="text-gray-500">Wait for our next major sale event to grab exclusive vouchers.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Offer;
