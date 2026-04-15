import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Trash2, Eye, Loader2, MessageSquare, Clock, CheckCircle, AlertCircle, X } from 'lucide-react';

const ContactTable = () => {
    const [contacts, setContacts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedContact, setSelectedContact] = useState(null);
    const [isUpdating, setIsUpdating] = useState(false);

    useEffect(() => {
        fetchContacts();
    }, []);

    const fetchContacts = async () => {
        try {
            setIsLoading(true);
            const response = await fetch('/api/contact/all');
            if (!response.ok) throw new Error('Failed to fetch contacts');
            const result = await response.json();
            setContacts(result.data);
            setError(null);
        } catch (err) {
            console.error('Fetch Contacts Error:', err);
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this contact message?')) return;
        try {
            const response = await fetch(`/api/contact/${id}`, {
                method: 'DELETE',
            });
            if (response.ok) {
                setContacts(contacts.filter(c => c._id !== id));
                if (selectedContact?._id === id) setSelectedContact(null);
            } else {
                alert('Failed to delete contact message');
            }
        } catch (err) {
            console.error('Delete Contact Error:', err);
            alert('Error deleting contact message');
        }
    };

    const handleUpdateStatus = async (id, status, responseText) => {
        try {
            setIsUpdating(true);
            const user = JSON.parse(localStorage.getItem('user'));
            const res = await fetch(`/api/contact/${id}/respond`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    status,
                    response: responseText,
                    respondedBy: user._id
                })
            });

            if (res.ok) {
                const updated = await res.json();
                setContacts(contacts.map(c => c._id === id ? updated.data : c));
                setSelectedContact(updated.data);
                alert('Response sent successfully');
            } else {
                alert('Failed to update contact');
            }
        } catch (err) {
            console.error('Update Contact Error:', err);
            alert('Error updating contact');
        } finally {
            setIsUpdating(false);
        }
    };

    const getStatusStyle = (status) => {
        switch (status) {
            case 'pending': return 'bg-yellow-100 text-yellow-700';
            case 'in-progress': return 'bg-blue-100 text-blue-700';
            case 'resolved': return 'bg-green-100 text-green-700';
            case 'closed': return 'bg-gray-100 text-gray-700';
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
        <div className="space-y-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
            >
                <div className="p-6 border-b border-gray-200">
                    <h2 className="text-xl font-bold text-gray-800">Contact Inquiries</h2>
                    <p className="text-sm text-gray-600">Review and respond to customer messages</p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-200 text-gray-600 text-sm">
                            <tr>
                                <th className="px-6 py-4 font-semibold uppercase">From</th>
                                <th className="px-6 py-4 font-semibold uppercase">Subject</th>
                                <th className="px-6 py-4 font-semibold uppercase">Status</th>
                                <th className="px-6 py-4 font-semibold uppercase">Date</th>
                                <th className="px-6 py-4 font-semibold uppercase text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {contacts.map((contact) => (
                                <tr key={contact._id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col">
                                            <span className="font-medium text-gray-800">{contact.name}</span>
                                            <span className="text-xs text-gray-500">{contact.email}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-sm font-medium text-gray-700 line-clamp-1">{contact.subject}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${getStatusStyle(contact.status)}`}>
                                            {contact.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-500">
                                        {new Date(contact.createdAt).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                onClick={() => setSelectedContact(contact)}
                                                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                title="View & Respond"
                                            >
                                                <Eye size={18} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(contact._id)}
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

            {/* Response Modal/Section */}
            {selectedContact && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white rounded-xl shadow-lg border border-gray-200 p-6"
                >
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h3 className="text-lg font-bold text-gray-800">Message Details</h3>
                            <p className="text-sm text-gray-600">From: {selectedContact.name} ({selectedContact.email})</p>
                        </div>
                        <button
                            onClick={() => setSelectedContact(null)}
                            className="text-gray-400 hover:text-gray-600"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs font-bold text-gray-400 uppercase">Subject</label>
                                <p className="text-gray-800 font-medium">{selectedContact.subject}</p>
                            </div>
                            <div>
                                <label className="text-xs font-bold text-gray-400 uppercase">Message</label>
                                <div className="mt-1 p-4 bg-gray-50 rounded-lg border border-gray-100 text-gray-700 whitespace-pre-wrap">
                                    {selectedContact.message}
                                </div>
                            </div>
                            <div className="flex items-center gap-4 text-xs text-gray-500">
                                <span className="flex items-center gap-1"><Clock size={14} /> Submitted: {new Date(selectedContact.createdAt).toLocaleString()}</span>
                            </div>
                        </div>

                        <div className="space-y-4 border-l pl-8">
                            <div>
                                <label className="text-xs font-bold text-gray-400 uppercase">Admin Action</label>
                                <div className="mt-2 space-y-4">
                                    <div>
                                        <label className="text-sm font-medium text-gray-700">Update Status</label>
                                        <div className="flex gap-2 mt-2">
                                            {['pending', 'in-progress', 'resolved', 'closed'].map(s => (
                                                <button
                                                    key={s}
                                                    onClick={() => handleUpdateStatus(selectedContact._id, s, selectedContact.response)}
                                                    className={`px-3 py-1 rounded-lg text-xs font-bold border transition-all ${selectedContact.status === s
                                                        ? 'bg-blue-600 border-blue-600 text-white'
                                                        : 'bg-white border-gray-200 text-gray-500 hover:border-blue-300'}`}
                                                >
                                                    {s.split('-').join(' ')}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="text-sm font-medium text-gray-700">Response / Notes</label>
                                        <textarea
                                            value={selectedContact.response || ''}
                                            onChange={(e) => setSelectedContact({ ...selectedContact, response: e.target.value })}
                                            className="w-full mt-2 p-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm h-32"
                                            placeholder="Write your response or internal notes here..."
                                        ></textarea>
                                    </div>

                                    <button
                                        onClick={() => handleUpdateStatus(selectedContact._id, selectedContact.status, selectedContact.response)}
                                        disabled={isUpdating}
                                        className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
                                    >
                                        {isUpdating ? <Loader2 size={18} className="animate-spin" /> : <MessageSquare size={18} />}
                                        Save Response & Update
                                    </button>
                                </div>
                            </div>

                            {selectedContact.respondedAt && (
                                <div className="p-4 bg-green-50 rounded-lg border border-green-100 mt-4">
                                    <div className="flex items-center gap-2 text-green-700 font-bold text-xs uppercase mb-1">
                                        <CheckCircle size={14} /> Last Updated
                                    </div>
                                    <p className="text-xs text-green-600">
                                        Responded on {new Date(selectedContact.respondedAt).toLocaleString()}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    );
};

export default ContactTable;
