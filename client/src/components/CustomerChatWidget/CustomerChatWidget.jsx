import React, { useState, useEffect, useRef } from 'react';
import {
    MessageCircle,
    X,
    Send,
    Zap,
    Paperclip,
    CheckCheck,
    Trash2,
    Edit2,
    Image as ImageIcon,
    Store
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CustomerChatWidget = ({ storeId, storeName, storeLogo }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [user, setUser] = useState(null);
    const [imagePreviews, setImagePreviews] = useState([]);
    const [editingMessage, setEditingMessage] = useState(null);
    const messagesEndRef = useRef(null);
    const fileInputRef = useRef(null);

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem('user'));
        if (storedUser) {
            setUser(storedUser);
            setIsLoggedIn(true);
        }
    }, []);

    const fetchMessages = async () => {
        if (!user || !storeId) return;
        try {
            const response = await fetch(`/api/messages/conversation/${storeId}/${user._id}`);
            if (response.ok) {
                const data = await response.json();
                setMessages(data.messages || []);
            }
        } catch (error) {
            console.error("Error fetching messages:", error);
        }
    };

    useEffect(() => {
        if (isOpen && isLoggedIn) {
            fetchMessages();
            const interval = setInterval(fetchMessages, 3000); // Poll every 3s
            return () => clearInterval(interval);
        }
    }, [isOpen, isLoggedIn, storeId]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isOpen]);

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if ((!newMessage.trim() && !fileInputRef.current?.files?.length) || !isLoggedIn) return;

        const formData = new FormData();
        formData.append('senderId', user._id);
        formData.append('receiverId', storeId);
        formData.append('storeId', storeId);
        formData.append('message', newMessage);
        formData.append('senderModel', 'Customer');

        if (fileInputRef.current?.files?.length) {
            Array.from(fileInputRef.current.files).forEach(file => {
                formData.append('images', file);
            });
        }

        try {
            const endpoint = editingMessage
                ? `/api/messages/${editingMessage._id}`
                : '/api/messages/send';

            const method = editingMessage ? 'PUT' : 'POST';

            let body;
            let headers = {};

            if (editingMessage) {
                body = JSON.stringify({ message: newMessage });
                headers['Content-Type'] = 'application/json';
            } else {
                body = formData;
            }

            const response = await fetch(endpoint, {
                method,
                headers,
                body
            });

            if (response.ok) {
                setNewMessage('');
                setEditingMessage(null);
                setImagePreviews([]);
                if (fileInputRef.current) fileInputRef.current.value = '';
                fetchMessages();
            }
        } catch (error) {
            console.error("Error sending message:", error);
        }
    };

    const handleDeleteMessage = async (messageId) => {
        if (!window.confirm("Delete this message?")) return;
        try {
            const response = await fetch(`/api/messages/${messageId}`, {
                method: 'DELETE'
            });
            if (response.ok) {
                setMessages(messages.filter(m => m._id !== messageId));
            }
        } catch (error) {
            console.error("Error deleting message:", error);
        }
    };

    const handleImageUpload = (e) => {
        const files = Array.from(e.target.files);
        if (files.length > 0) {
            files.forEach(file => {
                const reader = new FileReader();
                reader.onloadend = () => {
                    setImagePreviews(prev => [...prev, reader.result]);
                };
                reader.readAsDataURL(file);
            });
        }
    };

    return (
        <>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20, x: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20, x: 20 }}
                        transition={{ type: "spring", bounce: 0.3 }}
                        className="fixed bottom-24 right-6 w-96 h-[600px] bg-white rounded-[2rem] shadow-2xl z-50 overflow-hidden flex flex-col border border-gray-100 font-sans"
                    >
                        {/* Modern Header */}
                        <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 p-6 flex items-center justify-between text-white relative overflow-hidden shadow-lg">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16 blur-3xl pointer-events-none" />

                            <div className="flex items-center gap-4 relative z-10">
                                <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center overflow-hidden border border-white/30 shadow-xl">
                                    {storeLogo ? (
                                        <img src={storeLogo} alt="Store" className="w-full h-full object-cover" />
                                    ) : (
                                        <Store className="w-6 h-6 text-white" />
                                    )}
                                </div>
                                <div>
                                    <h3 className="font-black text-lg tracking-tight leading-none mb-1">{storeName || 'Store Support'}</h3>
                                    <p className="text-[10px] text-blue-200 font-black uppercase tracking-widest flex items-center gap-1.5">
                                        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                                        Seller Online
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="bg-white/10 hover:bg-white/20 p-2 rounded-xl transition-all relative z-10"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Login Gate / Messages Area */}
                        {!isLoggedIn ? (
                            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-gray-50/50">
                                <div className="w-20 h-20 bg-white rounded-3xl shadow-xl flex items-center justify-center mb-6 text-blue-600 rotate-3 transition-transform hover:rotate-6">
                                    <Zap className="w-10 h-10" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Start a Conversation</h3>
                                <p className="text-sm text-gray-500 mb-8 leading-relaxed max-w-[240px]">
                                    Log in to chat directly with our store team about products and orders.
                                </p>
                                <a href="/login" className="px-8 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 w-full flex items-center justify-center gap-2">
                                    Login to Chat
                                </a>
                            </div>
                        ) : (
                            <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-gray-50 custom-scrollbar">
                                <div className="text-center">
                                    <span className="text-[10px] uppercase font-bold text-gray-400 tracking-widest bg-gray-100 px-3 py-1 rounded-full">Today</span>
                                </div>

                                {messages.map((msg) => {
                                    const isMe = msg.senderModel === 'Customer';
                                    return (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            key={msg._id}
                                            className={`flex ${isMe ? 'justify-end' : 'justify-start'} group`}
                                        >
                                            <div className={`max-w-[85%] relative flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                                                <div
                                                    className={`p-3.5 px-5 shadow-sm text-sm leading-relaxed relative ${isMe
                                                        ? 'bg-blue-600 text-white rounded-2xl rounded-tr-sm'
                                                        : 'bg-white text-gray-800 rounded-2xl rounded-tl-sm border border-gray-100'
                                                        }`}
                                                >
                                                    {isMe && !msg.isDeleted && (
                                                        <div className="absolute -top-8 right-0 hidden group-hover:flex items-center gap-1 bg-white shadow-lg p-1 rounded-lg border border-gray-100 z-10">
                                                            <button
                                                                onClick={() => {
                                                                    setEditingMessage(msg);
                                                                    setNewMessage(msg.message);
                                                                }}
                                                                className="p-1.5 hover:bg-gray-50 rounded-md text-slate-600 transition-colors"
                                                                title="Edit"
                                                            >
                                                                <Edit2 className="w-3.5 h-3.5" />
                                                            </button>
                                                            <div className="w-px h-3 bg-gray-200" />
                                                            <button
                                                                onClick={() => handleDeleteMessage(msg._id)}
                                                                className="p-1.5 hover:bg-red-50 rounded-md text-red-500 transition-colors"
                                                                title="Delete"
                                                            >
                                                                <Trash2 className="w-3.5 h-3.5" />
                                                            </button>
                                                        </div>
                                                    )}

                                                    {msg.images && msg.images.length > 0 && (
                                                        <div className={`mb-3 grid gap-2 ${msg.images.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                                                            {msg.images.map((img, idx) => (
                                                                <img
                                                                    key={idx}
                                                                    src={img}
                                                                    alt="Shared"
                                                                    className="rounded-xl w-full h-auto object-cover border border-black/5"
                                                                />
                                                            ))}
                                                        </div>
                                                    )}

                                                    {msg.message}
                                                </div>

                                                <div className="flex items-center gap-1.5 mt-1.5 px-1">
                                                    {msg.isEdited && <span className="text-[10px] text-gray-400 italic">edited</span>}
                                                    <span className="text-[10px] font-medium text-gray-400">
                                                        {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                    </span>
                                                    {isMe && (
                                                        <CheckCheck className={`w-3.5 h-3.5 ${msg.isRead ? 'text-blue-500' : 'text-gray-300'}`} />
                                                    )}
                                                </div>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                                <div ref={messagesEndRef} />
                            </div>
                        )}

                        {/* Modern Input Area */}
                        {isLoggedIn && (
                            <div className="p-4 bg-white border-t border-gray-100">
                                <AnimatePresence>
                                    {imagePreviews.length > 0 && (
                                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="flex gap-2 overflow-x-auto pb-4 custom-scrollbar">
                                            {imagePreviews.map((pre, i) => (
                                                <div key={i} className="relative w-20 h-20 flex-shrink-0">
                                                    <img src={pre} className="w-full h-full object-cover rounded-2xl border-2 border-indigo-100 shadow-md" alt="" />
                                                    <button onClick={() => setImagePreviews(prev => prev.filter((_, idx) => idx !== i))} className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full shadow-lg"><X size={10} /></button>
                                                </div>
                                            ))}
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                {editingMessage && (
                                    <div className="flex items-center justify-between bg-indigo-50 px-4 py-2 rounded-2xl text-[10px] text-indigo-700 font-black uppercase tracking-widest mb-3 border border-indigo-100 shadow-sm">
                                        <span className="truncate max-w-[200px]">Editing Message</span>
                                        <button onClick={() => { setEditingMessage(null); setNewMessage('') }} className="hover:text-red-500 transition-colors"><X size={14} /></button>
                                    </div>
                                )}

                                <form
                                    onSubmit={handleSendMessage}
                                    className="flex items-end gap-2 bg-gray-50/80 p-2 rounded-[2rem] border border-gray-200 focus-within:ring-[3px] focus-within:ring-indigo-100 focus-within:border-indigo-400 transition-all group shadow-inner"
                                >
                                    <button
                                        type="button"
                                        className="p-3 text-gray-400 hover:text-indigo-600 hover:bg-white rounded-full transition-all shadow-sm active:scale-90"
                                        onClick={() => fileInputRef.current.click()}
                                    >
                                        <ImageIcon size={20} />
                                    </button>

                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        className="hidden"
                                        multiple
                                        accept="image/*"
                                        onChange={handleImageUpload}
                                    />

                                    <textarea
                                        value={newMessage}
                                        onChange={(e) => setNewMessage(e.target.value)}
                                        placeholder="Type your message..."
                                        className="flex-1 bg-transparent border-none outline-none text-sm py-2.5 min-w-0 placeholder:text-gray-400 font-semibold resize-none h-12 custom-scrollbar"
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' && !e.shiftKey) {
                                                e.preventDefault();
                                                handleSendMessage(e);
                                            }
                                        }}
                                    />

                                    <button
                                        type="submit"
                                        disabled={!newMessage.trim() && imagePreviews.length === 0}
                                        className="p-3 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-xl shadow-indigo-500/30 transition-all active:scale-90 flex-shrink-0"
                                    >
                                        <Send size={20} className="ml-0.5" />
                                    </button>
                                </form>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Floating Trigger Button */}
            {!isOpen && (
                <motion.button
                    layoutId="chat-trigger"
                    initial={{ scale: 0, rotate: 180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsOpen(true)}
                    className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-tr from-slate-900 to-slate-800 rounded-full shadow-2xl z-40 flex items-center justify-center border-4 border-white ring-4 ring-slate-900/10"
                >
                    <MessageCircle className="w-7 h-7 text-white" />
                    <span className="absolute top-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-white" />
                </motion.button>
            )}
        </>
    );
};

export default CustomerChatWidget;
