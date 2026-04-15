import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Megaphone, ExternalLink, ShieldCheck, Sparkles, ChevronRight, Store } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Ads = () => {
    const [ads, setAds] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const getImageUrl = (path) => {
        if (!path) return "https://via.placeholder.com/800";
        if (path.startsWith('http')) return path;
        return `${window.location.origin.replace('5173', '5000')}${path.startsWith('/') ? '' : '/'}${path}`;
    };

    useEffect(() => {
        const fetchAds = async () => {
            try {
                const response = await fetch('/api/auth/ads');
                if (response.ok) {
                    const data = await response.json();
                    setAds(data);
                }
            } catch (error) {
                console.error("Error fetching ads:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchAds();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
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
                        className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-50 text-amber-600 rounded-full text-sm font-bold mb-4"
                    >
                        <Megaphone size={16} />
                        PARTNER BRAND PROMOTIONS
                    </motion.div>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">Partner Brand Ads</h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Explore featured collections and exclusive launches from our top-tier marketplace partners.
                    </p>
                </div>

                {/* Ads Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {ads.map((ad, index) => (
                        <motion.div
                            key={ad._id}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 h-[450px]"
                        >
                            {/* Background Image */}
                            <img
                                src={getImageUrl(ad.image)}
                                alt={ad.title}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />

                            {/* Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                            {/* Verified Badge */}
                            <div className="absolute top-6 left-6 flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full">
                                <ShieldCheck size={16} className="text-amber-400" />
                                <span className="text-white text-xs font-bold uppercase tracking-widest">Verified Partner</span>
                            </div>

                            {/* Content */}
                            <div className="absolute bottom-10 left-10 right-10">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                >
                                    <h3 className="text-3xl font-black text-white mb-2 leading-tight uppercase group-hover:text-amber-400 transition-colors">
                                        {ad.title}
                                    </h3>
                                    <p className="text-gray-300 text-sm mb-6 line-clamp-3 font-medium max-w-lg leading-relaxed">
                                        {ad.description || "Exciting new arrivals from our top brand partners. Shop the latest collection and get exclusive deals available only on our marketplace."}
                                    </p>

                                    <div className="flex flex-wrap gap-4">
                                        <motion.button
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={() => ad.storeId && navigate(`/store/${ad.storeId}`)}
                                            className="px-8 py-3.5 bg-amber-500 text-gray-900 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-amber-500/30 flex items-center gap-2"
                                        >
                                            <Store size={18} /> Visit Store
                                        </motion.button>
                                        <button className="px-8 py-3.5 bg-white/20 backdrop-blur-md border border-white/30 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white hover:text-gray-900 transition-all flex items-center gap-2">
                                            Details <ChevronRight size={18} />
                                        </button>
                                    </div>
                                </motion.div>
                            </div>

                            {/* Highlight Sparkle */}
                            <div className="absolute top-6 right-6 text-white/40 animate-pulse">
                                <Sparkles size={24} />
                            </div>
                        </motion.div>
                    ))}
                </div>

                {ads.length === 0 && (
                    <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-sm">
                        <Megaphone size={48} className="mx-auto text-gray-300 mb-4" />
                        <h3 className="text-xl font-bold text-gray-900 mb-2">No Active Promotions</h3>
                        <p className="text-gray-500">Brands are currently preparing their next big campaigns. Check back soon!</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Ads;
