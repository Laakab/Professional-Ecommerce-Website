import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Image as ImageIcon, Edit, Trash2, Plus, ExternalLink, Loader2 } from 'lucide-react';
import { useNavigate, NavLink } from 'react-router-dom';

const AdsTable = () => {
    const navigate = useNavigate();
    const [ads, setAds] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchAds();
    }, []);

    const fetchAds = async () => {
        try {
            setIsLoading(true);
            const response = await fetch('/api/admin/ads');
            if (!response.ok) throw new Error('Failed to fetch ads');
            const data = await response.json();
            setAds(data);
            setError(null);
        } catch (err) {
            console.error('Fetch Ads Error:', err);
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this advertisement?')) return;
        try {
            const response = await fetch(`/api/admin/ads/${id}`, {
                method: 'DELETE',
            });
            if (response.ok) {
                setAds(ads.filter(a => a._id !== id));
            } else {
                alert('Failed to delete advertisement');
            }
        } catch (err) {
            console.error('Delete Ad Error:', err);
            alert('Error deleting advertisement');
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
                    <h2 className="text-xl font-bold text-gray-800">Advertisements</h2>
                    <p className="text-sm text-gray-600">Banners and promotional assets</p>
                </div>
                <NavLink
                    to="/admin-dashboard/add-ads"
                    className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                    <Plus size={18} />
                    <span>Add New Advertisement</span>
                </NavLink>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-200 text-gray-600 text-sm">
                        <tr>
                            <th className="px-6 py-4 font-semibold uppercase">Preview</th>
                            <th className="px-6 py-4 font-semibold uppercase">Title</th>
                            <th className="px-6 py-4 font-semibold uppercase">Placement</th>
                            <th className="px-6 py-4 font-semibold uppercase">Stats</th>
                            <th className="px-6 py-4 font-semibold uppercase">Status</th>
                            <th className="px-6 py-4 font-semibold uppercase text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {ads.map((ad) => (
                            <tr key={ad._id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="w-16 h-10 rounded bg-gray-100 flex items-center justify-center overflow-hidden border border-gray-200">
                                        {ad.image ? (
                                            <img src={ad.image} alt={ad.title} className="w-full h-full object-cover" />
                                        ) : (
                                            <ImageIcon className="text-gray-400" size={20} />
                                        )}
                                    </div>
                                </td>
                                <td className="px-6 py-4 font-medium text-gray-800">{ad.title}</td>
                                <td className="px-6 py-4 text-sm text-gray-600">Dynamic Placement</td>
                                <td className="px-6 py-4">
                                    <div className="text-xs">
                                        <div className="text-gray-500">Views: <span className="font-semibold text-gray-700">0</span></div>
                                        <div className="text-gray-500">Clicks: <span className="font-semibold text-gray-700">0</span></div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${ad.status === 'active'
                                        ? 'bg-green-100 text-green-700'
                                        : 'bg-gray-100 text-gray-700'
                                        }`}>
                                        {ad.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end gap-2">
                                        <button
                                            onClick={() => navigate(`/admin-dashboard/add-ads/${ad._id}`)}
                                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                        >
                                            <Edit size={18} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(ad._id)}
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
            </div>
        </motion.div>
    );
};

export default AdsTable;

