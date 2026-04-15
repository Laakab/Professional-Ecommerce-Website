import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Edit, Trash2, Plus, Clock, Loader2 } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const EventTable = () => {
    const [events, setEvents] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            setIsLoading(true);
            const user = JSON.parse(localStorage.getItem('user'));
            const response = await fetch(`/api/seller/events?sellerId=${user?._id}`);
            if (!response.ok) throw new Error('Failed to fetch events');
            const data = await response.json();
            setEvents(data);
            setError(null);
        } catch (err) {
            console.error('Fetch Events Error:', err);
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this event?')) return;
        try {
            const response = await fetch(`/api/seller/events/${id}`, {
                method: 'DELETE',
            });
            if (response.ok) {
                setEvents(events.filter(e => e._id !== id));
            } else {
                alert('Failed to delete event');
            }
        } catch (err) {
            console.error('Delete Event Error:', err);
            alert('Error deleting event');
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'active': return 'bg-green-100 text-green-700';
            case 'inactive': return 'bg-gray-100 text-gray-700';
            case 'completed': return 'bg-blue-100 text-blue-700';
            default: return 'bg-gray-100 text-gray-700';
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
                    <h2 className="text-xl font-bold text-gray-800">My Events</h2>
                    <p className="text-sm text-gray-600">Promote your products through events</p>
                </div>
                <NavLink
                    to="/store-dashboard/add-event"
                    className="flex items-center justify-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
                >
                    <Plus size={18} />
                    <span>Create New Event</span>
                </NavLink>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-200 text-gray-600 text-sm">
                        <tr>
                            <th className="px-6 py-4 font-semibold uppercase">Event Name</th>
                            <th className="px-6 py-4 font-semibold uppercase">Duration</th>
                            <th className="px-6 py-4 font-semibold uppercase">Status</th>
                            <th className="px-6 py-4 font-semibold uppercase text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {events.map((event) => (
                            <tr key={event._id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded bg-gray-100 flex items-center justify-center overflow-hidden">
                                            {event.image ? (
                                                <img src={event.image} alt="" className="w-full h-full object-cover" />
                                            ) : (
                                                <Calendar className="text-gray-400" size={20} />
                                            )}
                                        </div>
                                        <span className="font-medium text-gray-800">{event.title}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-600">
                                    <div className="flex items-center gap-2">
                                        <Clock size={14} />
                                        <span>
                                            {new Date(event.startDate).toLocaleDateString()} to {new Date(event.endDate).toLocaleDateString()}
                                        </span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${getStatusColor(event.status)}`}>
                                        {event.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end gap-2">
                                        <NavLink
                                            to={`/store-dashboard/add-event/${event._id}`}
                                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                        >
                                            <Edit size={18} />
                                        </NavLink>
                                        <button
                                            onClick={() => handleDelete(event._id)}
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
                {events.length === 0 && (
                    <div className="p-10 text-center text-gray-500">
                        You have no events. Create your first event!
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export default EventTable;

