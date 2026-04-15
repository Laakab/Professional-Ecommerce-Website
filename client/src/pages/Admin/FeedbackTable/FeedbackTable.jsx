import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, Trash2, Eye, Loader2, MessageSquare, Clock, CheckCircle, X, Filter } from 'lucide-react';

const FeedbackTable = () => {
    const [feedbacks, setFeedbacks] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedFeedback, setSelectedFeedback] = useState(null);
    const [isUpdating, setIsUpdating] = useState(false);
    const [stats, setStats] = useState(null);

    useEffect(() => {
        fetchFeedbacks();
        fetchStats();
    }, []);

    const fetchFeedbacks = async () => {
        try {
            setIsLoading(true);
            const response = await fetch('/api/feedback/all');
            if (!response.ok) throw new Error('Failed to fetch feedback');
            const result = await response.json();
            setFeedbacks(result.data);
            setError(null);
        } catch (err) {
            console.error('Fetch Feedback Error:', err);
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    const fetchStats = async () => {
        try {
            const response = await fetch('/api/feedback/stats/overview');
            if (response.ok) {
                const result = await response.json();
                setStats(result.data);
            }
        } catch (error) {
            console.error('Error fetching feedback stats:', error);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this feedback?')) return;
        try {
            const response = await fetch(`/api/feedback/${id}`, {
                method: 'DELETE',
            });
            if (response.ok) {
                setFeedbacks(feedbacks.filter(f => f._id !== id));
                if (selectedFeedback?._id === id) setSelectedFeedback(null);
                fetchStats();
            } else {
                alert('Failed to delete feedback');
            }
        } catch (err) {
            console.error('Delete Feedback Error:', err);
            alert('Error deleting feedback');
        }
    };

    const handleUpdateReview = async (id, status, adminNotes) => {
        try {
            setIsUpdating(true);
            const user = JSON.parse(localStorage.getItem('user'));
            const res = await fetch(`/api/feedback/${id}/review`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    status,
                    adminNotes,
                    reviewedBy: user._id
                })
            });

            if (res.ok) {
                const updated = await res.json();
                setFeedbacks(feedbacks.map(f => f._id === id ? updated.data : f));
                setSelectedFeedback(updated.data);
                alert('Feedback reviewed successfully');
            } else {
                alert('Failed to update feedback');
            }
        } catch (err) {
            console.error('Update Feedback Error:', err);
            alert('Error updating feedback');
        } finally {
            setIsUpdating(false);
        }
    };

    const getStatusStyle = (status) => {
        switch (status) {
            case 'pending': return 'bg-yellow-100 text-yellow-700';
            case 'reviewed': return 'bg-blue-100 text-blue-700';
            case 'implemented': return 'bg-green-100 text-green-700';
            case 'archived': return 'bg-gray-100 text-gray-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    const renderStars = (rating) => {
        return (
            <div className="flex text-yellow-500">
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
            {/* Stats Overview */}
            {stats && (
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                        <p className="text-gray-500 text-sm font-medium">Total Feedback</p>
                        <p className="text-2xl font-black text-gray-900 mt-1">{stats.totalFeedback}</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                        <p className="text-gray-500 text-sm font-medium">Average Rating</p>
                        <div className="flex items-center gap-2 mt-1">
                            <p className="text-2xl font-black text-gray-900">{stats.averageRating.toFixed(1)}</p>
                            {renderStars(Math.round(stats.averageRating))}
                        </div>
                    </div>
                    {/* Add more stats as needed */}
                </div>
            )}

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
            >
                <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                    <div>
                        <h2 className="text-xl font-bold text-gray-800">Customer Feedback</h2>
                        <p className="text-sm text-gray-600">Analyze user experience and suggestions</p>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-200 text-gray-600 text-sm">
                            <tr>
                                <th className="px-6 py-4 font-semibold uppercase">Customer</th>
                                <th className="px-6 py-4 font-semibold uppercase">Rating</th>
                                <th className="px-6 py-4 font-semibold uppercase">Category</th>
                                <th className="px-6 py-4 font-semibold uppercase">Status</th>
                                <th className="px-6 py-4 font-semibold uppercase text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {feedbacks.map((f) => (
                                <tr key={f._id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col">
                                            <span className="font-medium text-gray-800">{f.customerId?.name || 'Anonymous'}</span>
                                            <span className="text-xs text-gray-500">{f.customerId?.email || ''}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        {renderStars(f.rating)}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full font-bold uppercase">
                                            {f.category}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${getStatusStyle(f.status)}`}>
                                            {f.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                onClick={() => setSelectedFeedback(f)}
                                                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                title="View & Review"
                                            >
                                                <Eye size={18} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(f._id)}
                                                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                title="Delete"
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

            {/* Feedback Detail Modal */}
            {selectedFeedback && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white rounded-xl shadow-lg border border-gray-200 p-6"
                >
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h3 className="text-lg font-bold text-gray-800">Feedback Breakdown</h3>
                            <p className="text-sm text-gray-600">Category: <span className="uppercase font-bold text-blue-600">{selectedFeedback.category}</span></p>
                        </div>
                        <button
                            onClick={() => setSelectedFeedback(null)}
                            className="text-gray-400 hover:text-gray-600"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                            <div className="flex items-center gap-4">
                                <label className="text-xs font-bold text-gray-400 uppercase">Rating Given:</label>
                                {renderStars(selectedFeedback.rating)}
                            </div>
                            <div>
                                <label className="text-xs font-bold text-gray-400 uppercase block mb-1">Feedback Message</label>
                                <div className="p-4 bg-gray-50 rounded-lg border border-gray-100 text-gray-700 italic">
                                    "{selectedFeedback.message}"
                                </div>
                            </div>
                            <div className="flex items-center gap-4 text-xs text-gray-500">
                                <span className="flex items-center gap-1"><Clock size={14} /> Submitted: {new Date(selectedFeedback.createdAt).toLocaleString()}</span>
                            </div>
                        </div>

                        <div className="space-y-4 border-l pl-8">
                            <div>
                                <label className="text-xs font-bold text-gray-400 uppercase">Admin Review</label>
                                <div className="mt-2 space-y-4">
                                    <div>
                                        <label className="text-sm font-medium text-gray-700">Set Status</label>
                                        <div className="flex flex-wrap gap-2 mt-2">
                                            {['pending', 'reviewed', 'implemented', 'archived'].map(s => (
                                                <button
                                                    key={s}
                                                    onClick={() => handleUpdateReview(selectedFeedback._id, s, selectedFeedback.adminNotes)}
                                                    className={`px-3 py-1 rounded-lg text-xs font-bold border transition-all ${selectedFeedback.status === s
                                                        ? 'bg-blue-600 border-blue-600 text-white'
                                                        : 'bg-white border-gray-200 text-gray-500 hover:border-blue-300'}`}
                                                >
                                                    {s}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="text-sm font-medium text-gray-700">Internal Notes</label>
                                        <textarea
                                            value={selectedFeedback.adminNotes || ''}
                                            onChange={(e) => setSelectedFeedback({ ...selectedFeedback, adminNotes: e.target.value })}
                                            className="w-full mt-2 p-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm h-32"
                                            placeholder="Write internal notes for this feedback..."
                                        ></textarea>
                                    </div>

                                    <button
                                        onClick={() => handleUpdateReview(selectedFeedback._id, selectedFeedback.status, selectedFeedback.adminNotes)}
                                        disabled={isUpdating}
                                        className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
                                    >
                                        {isUpdating ? <Loader2 size={18} className="animate-spin" /> : <CheckCircle size={18} />}
                                        Mark as Reviewed
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    );
};

export default FeedbackTable;
