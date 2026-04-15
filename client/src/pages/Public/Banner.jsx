import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Layout, Image as ImageIcon, Sparkles, Monitor, Tablet, ShoppingCart, ChevronRight, Zap } from 'lucide-react';

const Banner = () => {
    const [data, setData] = useState({ banners: [], carousels: [] });
    const [loading, setLoading] = useState(true);

    const getImageUrl = (path) => {
        if (!path) return "https://via.placeholder.com/800";
        if (path.startsWith('http')) return path;
        return `${window.location.origin.replace('5173', '5000')}${path.startsWith('/') ? '' : '/'}${path}`;
    };

    useEffect(() => {
        const fetchBanners = async () => {
            try {
                const response = await fetch('/api/auth/banners');
                if (response.ok) {
                    const result = await response.json();
                    setData(result);
                }
            } catch (error) {
                console.error("Error fetching banners:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchBanners();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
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
                        className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-sm font-bold mb-4"
                    >
                        <Layout size={16} />
                        VISUAL MERCHANDISING SHOWCASE
                    </motion.div>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">Hero Banners & Carousels</h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        A collection of our high-impact visual displays used to highlight top trends and premium offers.
                    </p>
                </div>

                {/* Hero Carousels Section */}
                {data.carousels.length > 0 && (
                    <div className="mb-20">
                        <div className="flex items-center gap-3 mb-10">
                            <div className="p-2 bg-indigo-600 rounded-lg text-white">
                                <Monitor size={20} />
                            </div>
                            <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight">Main Hero Displays</h2>
                        </div>
                        <div className="space-y-12">
                            {data.carousels.map((item, index) => (
                                <motion.div
                                    key={item._id}
                                    initial={{ opacity: 0, scale: 0.98 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="relative h-[400px] md:h-[500px] rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white group"
                                >
                                    <img src={getImageUrl(item.image)} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="" />
                                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent" />
                                    <div className="absolute inset-0 flex items-center px-12 md:px-20">
                                        <div className="max-w-xl">
                                            <span className="px-4 py-1.5 bg-white/20 backdrop-blur-md rounded-full text-white text-[10px] font-black uppercase tracking-widest border border-white/30 mb-6 inline-block">
                                                Premium Spot {index + 1}
                                            </span>
                                            <h3 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight">
                                                {item.title}
                                            </h3>
                                            <p className="text-gray-200 text-lg mb-8 line-clamp-2 max-w-md">
                                                {item.subtitle || item.description || "Transform your lifestyle with our premium curated selections and exclusive brand launches."}
                                            </p>
                                            <button className="px-10 py-4 bg-white text-gray-900 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all shadow-xl shadow-black/20 flex items-center gap-2">
                                                {item.ctaButtonText || "Shop Collection"} <ChevronRight size={20} />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="absolute top-8 right-8 text-white/30">
                                        <Sparkles size={40} />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Promotional Banners Section */}
                {data.banners.length > 0 && (
                    <div>
                        <div className="flex items-center gap-3 mb-10">
                            <div className="p-2 bg-rose-600 rounded-lg text-white">
                                <Zap size={20} />
                            </div>
                            <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight">Promotional Ribbons</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {data.banners.map((banner, index) => (
                                <motion.div
                                    key={banner._id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="relative h-64 rounded-3xl overflow-hidden shadow-lg border border-gray-100 group"
                                >
                                    <img src={getImageUrl(banner.image)} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="" />
                                    <div className={`absolute inset-0 opacity-80 group-hover:opacity-90 transition-opacity`} style={{ background: banner.backgroundColor || '#000' }} />
                                    <div className="absolute inset-0 p-10 flex flex-col justify-center">
                                        <h4 className="text-white text-3xl font-black mb-1 drop-shadow-md">{banner.title}</h4>
                                        <p className="text-white/80 font-bold mb-4">{banner.subtitle}</p>
                                        <div className="mt-auto">
                                            <button className="px-6 py-2.5 bg-white text-gray-900 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-gray-100 transition-colors flex items-center gap-2">
                                                {banner.ctaButtonText || "View Deals"} <ShoppingCart size={14} />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="absolute top-6 right-6 text-white/20">
                                        <ImageIcon size={32} />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                )}

                {data.carousels.length === 0 && data.banners.length === 0 && (
                    <div className="text-center py-20 bg-white rounded-3xl border border-gray-100">
                        <ImageIcon size={48} className="mx-auto text-gray-300 mb-4" />
                        <h3 className="text-xl font-bold text-gray-900 mb-2">No Visual Media Found</h3>
                        <p className="text-gray-500">The design team is currently updating our visual content. Check back soon!</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Banner;
