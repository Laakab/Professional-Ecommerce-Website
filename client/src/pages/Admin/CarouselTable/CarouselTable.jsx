import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sliders, Edit, Trash2, Plus, Loader2 } from 'lucide-react';
import { useNavigate, NavLink } from 'react-router-dom';

const CarouselTable = () => {
    const navigate = useNavigate();
    const [carousels, setCarousels] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchCarousels();
    }, []);

    const fetchCarousels = async () => {
        try {
            setIsLoading(true);
            const response = await fetch('/api/admin/carousels');
            if (!response.ok) throw new Error('Failed to fetch carousels');
            const data = await response.json();
            setCarousels(data);
            setError(null);
        } catch (err) {
            console.error('Fetch Carousels Error:', err);
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this carousel?')) return;
        try {
            const response = await fetch(`/api/admin/carousels/${id}`, {
                method: 'DELETE',
            });
            if (response.ok) {
                setCarousels(carousels.filter(c => c._id !== id));
            } else {
                alert('Failed to delete carousel');
            }
        } catch (err) {
            console.error('Delete Carousel Error:', err);
            alert('Error deleting carousel');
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
                    <h2 className="text-xl font-bold text-gray-800">Homepage Carousels</h2>
                    <p className="text-sm text-gray-600">Manage interactive slider content</p>
                </div>
                <NavLink
                    to="/admin-dashboard/add-carousel"
                    className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                    <Plus size={18} />
                    <span>Add New Carousel</span>
                </NavLink>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-200 text-gray-600 text-sm">
                        <tr>
                            <th className="px-6 py-4 font-semibold uppercase">Preview</th>
                            <th className="px-6 py-4 font-semibold uppercase">Title</th>
                            <th className="px-6 py-4 font-semibold uppercase">Status</th>
                            <th className="px-6 py-4 font-semibold uppercase text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {carousels.map((carousel) => (
                            <tr key={carousel._id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="w-20 h-10 rounded bg-gray-100 flex items-center justify-center overflow-hidden border border-gray-200">
                                        {carousel.image ? (
                                            <img src={carousel.image} alt={carousel.title} className="w-full h-full object-cover" />
                                        ) : (
                                            <ImageIcon className="text-gray-400" size={20} />
                                        )}
                                    </div>
                                </td>
                                <td className="px-6 py-4 font-medium text-gray-800">{carousel.title}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${carousel.status === 'active'
                                        ? 'bg-green-100 text-green-700'
                                        : 'bg-gray-100 text-gray-700'
                                        }`}>
                                        {carousel.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end gap-2">
                                        <button
                                            onClick={() => navigate(`/admin-dashboard/add-carousel/${carousel._id}`)}
                                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                        >
                                            <Edit size={18} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(carousel._id)}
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
                {carousels.length === 0 && (
                    <div className="p-10 text-center text-gray-500">
                        No carousels found. Add your first carousel!
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export default CarouselTable;

