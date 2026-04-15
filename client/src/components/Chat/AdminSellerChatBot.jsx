import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Send,
    Smile,
    Image as ImageIcon,
    X,
    User,
    Store,
    Trash2,
    Edit2,
    Loader2,
    ArrowLeft,
    Search,
    ChevronRight
} from 'lucide-react';

const AdminSellerChatBot = ({ isOpen, onClose }) => {
    const [chatList, setChatList] = useState([]);
    const [selectedSeller, setSelectedSeller] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [showEmojis, setShowEmojis] = useState(false);
    const [editingMessage, setEditingMessage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const admin = JSON.parse(localStorage.getItem('user')) || {};
    const messagesEndRef = useRef(null);
    const fileInputRef = useRef(null);

    const emojis = ['👍', '❤️', '😂', '😮', '😢', '🔥', '✅', '❌', '📦', '💰'];

    const getSafeId = (userObj) => {
        if (!userObj) return null;
        if (typeof userObj === 'string') return userObj;
        return (userObj._id || userObj.id || null)?.toString();
    };

    const currentAdminId = getSafeId(admin);

    useEffect(() => {
        if (isOpen) {
            fetchChatList();
            const interval = setInterval(fetchChatList, 10000);
            return () => clearInterval(interval);
        }
    }, [isOpen]);

    useEffect(() => {
        if (selectedSeller) {
            fetchMessages();
            const interval = setInterval(fetchMessages, 5000);
            return () => clearInterval(interval);
        }
    }, [selectedSeller]);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const fetchChatList = async () => {
        try {
            const response = await fetch('/api/seller-admin-messages/admin/chat-list');
            const data = await response.json();
            if (data.success && Array.isArray(data.chatList)) {
                setChatList(data.chatList);
            }
        } catch (error) {
            console.error("Error fetching chat list:", error);
        }
    };

    const fetchMessages = async () => {
        if (!selectedSeller || !currentAdminId) return;
        try {
            const response = await fetch(`/api/seller-admin-messages/messages/${selectedSeller.sellerId}/${currentAdminId}`);
            const data = await response.json();
            if (data.success && Array.isArray(data.messages)) {
                setMessages(data.messages);

                // Mark as read
                await fetch('/api/seller-admin-messages/mark-read', {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        sellerId: selectedSeller.sellerId,
                        adminId: currentAdminId,
                        readerId: currentAdminId
                    })
                });
            }
        } catch (error) {
            console.error("Error fetching messages:", error);
        }
    };

    const handleSendMessage = async (e) => {
        if (e) e.preventDefault();
        if ((!newMessage.trim() && !imagePreview) || !selectedSeller) return;

        setIsLoading(true);
        try {
            const payload = {
                senderId: currentAdminId,
                receiverId: selectedSeller.sellerId,
                message: newMessage,
                senderModel: 'User',
                receiverModel: 'Seller',
                attachment: imagePreview
            };

            const response = await fetch('/api/seller-admin-messages/send', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            const data = await response.json();
            if (data.success) {
                setNewMessage('');
                setImagePreview(null);
                setMessages(prev => [...prev, data.data]);
                fetchChatList(); // Refresh list to update preview
            }
        } catch (error) {
            console.error("Error sending message:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleUpdateMessage = async (e) => {
        if (e) e.preventDefault();
        if (!editingMessage || !newMessage.trim()) return;

        setIsLoading(true);
        try {
            const response = await fetch(`/api/seller-admin-messages/update/${editingMessage._id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: newMessage })
            });

            const data = await response.json();
            if (data.success) {
                setMessages(prev => prev.map(m => m._id === editingMessage._id ? data.data : m));
                setEditingMessage(null);
                setNewMessage('');
            }
        } catch (error) {
            console.error("Error updating message:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleDeleteMessage = async (messageId) => {
        if (!window.confirm("Delete this message?")) return;
        try {
            const response = await fetch(`/api/seller-admin-messages/delete/${messageId}`, {
                method: 'DELETE'
            });
            if (response.ok) {
                setMessages(prev => prev.filter(m => m._id !== messageId));
            }
        } catch (error) {
            console.error("Error deleting message:", error);
        }
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const addEmoji = (emoji) => {
        setNewMessage(prev => prev + emoji);
        setShowEmojis(false);
    };

    const filteredChatList = chatList.filter(chat =>
        chat.sellerName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20, x: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20, x: 20 }}
                    className="fixed bottom-24 right-6 w-[450px] h-[510px] bg-white rounded-[2.5rem] shadow-2xl z-50 border border-gray-100 flex flex-col overflow-hidden"
                >
                    {/* Header */}
                    <div className="bg-gradient-to-br from-indigo-700 to-indigo-800 p-6 flex flex-col border-b border-indigo-600/20 shadow-lg">
                        <div className="flex justify-between items-center w-full">
                            <div className="flex items-center gap-3">
                                {selectedSeller ? (
                                    <button onClick={() => setSelectedSeller(null)} className="text-white/80 hover:text-white transition-all bg-white/10 p-2.5 rounded-2xl">
                                        <ArrowLeft size={18} />
                                    </button>
                                ) : (
                                    <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md border border-white/30">
                                        <Store size={24} className="text-white" />
                                    </div>
                                )}
                                <div>
                                    <h3 className="text-white font-black text-xl tracking-tight">
                                        {selectedSeller ? selectedSeller.sellerName : 'Seller Messenger'}
                                    </h3>
                                    <div className="flex items-center gap-2">
                                        <span className={`w-2 h-2 rounded-full animate-pulse ${selectedSeller ? 'bg-green-400' : 'bg-indigo-300'}`}></span>
                                        <p className="text-indigo-100/80 text-[10px] font-black uppercase tracking-[0.2em]">
                                            {selectedSeller ? 'Active Chat' : 'Management Portal'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <button onClick={onClose} className="text-white/80 hover:text-white transition-all bg-white/10 p-2.5 rounded-2xl">
                                <X size={20} />
                            </button>
                        </div>

                        {!selectedSeller && (
                            <div className="mt-6 relative">
                                <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50" />
                                <input
                                    type="text"
                                    placeholder="Search stores..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full bg-white/10 border border-white/20 rounded-2xl pl-12 pr-4 py-3 text-sm text-white placeholder:text-white/40 focus:bg-white/20 focus:outline-none transition-all font-medium"
                                />
                            </div>
                        )}
                    </div>

                    {/* Content Area */}
                    <div className="flex-1 bg-gray-50/50 flex flex-col min-h-0">
                        {selectedSeller ? (
                            <>
                                {/* Messages View */}
                                <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6">
                                    {messages.map((msg) => {
                                        const isMe = getSafeId(msg.senderId) === currentAdminId;
                                        return (
                                            <div key={msg._id} className={`flex ${isMe ? 'justify-end' : 'justify-start'} group mb-2`}>
                                                <div className={`max-w-[85%] relative`}>
                                                    <div className={`flex items-center gap-2 mb-1.5 px-2 ${isMe ? 'flex-row-reverse' : ''}`}>
                                                        <span className="text-[9px] font-black text-gray-300 uppercase tracking-widest">
                                                            {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                        </span>
                                                    </div>
                                                    <div className={`p-4 rounded-[1.5rem] shadow-sm relative ${isMe
                                                        ? 'bg-indigo-600 text-white rounded-tr-none'
                                                        : 'bg-white text-gray-800 shadow-sm border border-gray-100 rounded-tl-none'
                                                        }`}>
                                                        {msg.attachment && (
                                                            <img src={msg.attachment} className="w-full max-h-60 object-cover rounded-2xl mb-3 shadow-sm border border-black/5" alt="" />
                                                        )}
                                                        <p className="text-sm font-semibold leading-relaxed">{msg.message}</p>

                                                        {msg.isEdited && <span className="text-[8px] font-black uppercase mt-1.5 block opacity-50 tracking-tighter">Edited</span>}

                                                        {isMe && (
                                                            <div className="absolute right-0 top-0 -translate-y-[120%] flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-all duration-300">
                                                                <button onClick={() => { setEditingMessage(msg); setNewMessage(msg.message); }} className="p-2 bg-white/90 backdrop-blur-sm shadow-xl border border-gray-100 rounded-xl text-gray-400 hover:text-indigo-600 hover:scale-110 transition-all"><Edit2 size={12} /></button>
                                                                <button onClick={() => handleDeleteMessage(msg._id)} className="p-2 bg-white/90 backdrop-blur-sm shadow-xl border border-gray-100 rounded-xl text-gray-400 hover:text-red-600 hover:scale-110 transition-all"><Trash2 size={12} /></button>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                    {messages.length === 0 && (
                                        <div className="flex flex-col items-center justify-center py-20 text-center">
                                            <div className="w-20 h-20 bg-indigo-50 rounded-3xl flex items-center justify-center mb-4 text-indigo-200">
                                                <Store size={40} />
                                            </div>
                                            <p className="font-black text-gray-400 uppercase tracking-widest text-xs">No previous messages</p>
                                        </div>
                                    )}
                                    <div ref={messagesEndRef} />
                                </div>

                                {/* Chat Input */}
                                <div className="p-6 bg-white border-t border-gray-100">
                                    {imagePreview && (
                                        <div className="mb-4 relative w-24 h-24">
                                            <img src={imagePreview} className="w-full h-full object-cover rounded-3xl border-2 border-indigo-100 shadow-xl" alt="" />
                                            <button onClick={() => setImagePreview(null)} className="absolute -top-3 -right-3 bg-red-500 text-white p-1.5 rounded-full shadow-lg hover:scale-110 transition-all"><X size={12} /></button>
                                        </div>
                                    )}

                                    {editingMessage && (
                                        <div className="flex items-center justify-between bg-indigo-50/50 px-4 py-2 mb-4 rounded-2xl border border-indigo-100 text-[10px] text-indigo-600 font-black uppercase tracking-widest">
                                            <span className="flex items-center gap-2"><Edit2 size={12} /> Editing</span>
                                            <button onClick={() => { setEditingMessage(null); setNewMessage(''); }} className="hover:text-red-500"><X size={14} /></button>
                                        </div>
                                    )}

                                    <form onSubmit={editingMessage ? handleUpdateMessage : handleSendMessage} className="flex flex-col gap-3">
                                        <div className="relative group">
                                            <textarea
                                                value={newMessage}
                                                onChange={(e) => setNewMessage(e.target.value)}
                                                placeholder={`Reply to ${selectedSeller.sellerName}...`}
                                                className="w-full pl-6 pr-14 py-4 bg-gray-50/80 rounded-[2rem] border border-gray-200 focus:ring-[3px] focus:ring-indigo-100 focus:border-indigo-400 transition-all outline-none text-sm font-semibold resize-none h-16 custom-scrollbar"
                                                onKeyDown={(e) => {
                                                    if (e.key === 'Enter' && !e.shiftKey) {
                                                        e.preventDefault();
                                                        editingMessage ? handleUpdateMessage() : handleSendMessage();
                                                    }
                                                }}
                                            />
                                            <div className="absolute right-5 bottom-3.5 flex items-center gap-3">
                                                <button type="button" onClick={() => setShowEmojis(!showEmojis)} className="text-gray-400 hover:text-indigo-600 hover:scale-110 transition-all">
                                                    <Smile size={20} />
                                                </button>
                                                <AnimatePresence>
                                                    {showEmojis && (
                                                        <motion.div initial={{ opacity: 0, scale: 0.9, y: -20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: -20 }} className="absolute bottom-full right-0 mb-6 bg-white/90 backdrop-blur-xl p-4 rounded-[2rem] shadow-2xl border border-gray-100 flex flex-wrap gap-3 w-56 z-[110]">
                                                            {emojis.map(e => <button key={e} type="button" onClick={() => addEmoji(e)} className="text-xl hover:scale-150 transition-all active:scale-95">{e}</button>)}
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                                <button type="button" onClick={() => fileInputRef.current.click()} className="text-gray-400 hover:text-indigo-600 hover:scale-110 transition-all">
                                                    <ImageIcon size={20} />
                                                </button>
                                                <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageUpload} />
                                            </div>
                                        </div>
                                        <button
                                            type="submit"
                                            disabled={isLoading || (!newMessage.trim() && !imagePreview)}
                                            className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white py-4 rounded-[2rem] font-black uppercase tracking-[0.2em] text-[10px] hover:shadow-xl hover:shadow-indigo-500/30 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                                        >
                                            {isLoading ? <Loader2 className="animate-spin" size={18} /> : <>SEND REPLY <Send size={16} /></>}
                                        </button>
                                    </form>
                                </div>
                            </>
                        ) : (
                            /* Seller List View */
                            <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                                {filteredChatList.length > 0 ? (
                                    <div className="space-y-3">
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4 ml-2">Active Conversations</p>
                                        {filteredChatList.map((chat) => (
                                            <button
                                                key={chat.sellerId}
                                                onClick={() => setSelectedSeller(chat)}
                                                className="w-full flex items-center gap-4 p-5 bg-white border border-gray-100 rounded-[2rem] hover:shadow-xl hover:shadow-indigo-500/5 hover:-translate-y-1 transition-all duration-300 group overflow-hidden"
                                            >
                                                <div className="relative">
                                                    <img src={chat.sellerImage || 'https://via.placeholder.com/60'} alt={chat.sellerName} className="w-16 h-16 rounded-[1.5rem] object-cover border-2 border-indigo-50" />
                                                    {chat.unreadCount > 0 && (
                                                        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-black w-6 h-6 flex items-center justify-center rounded-full border-[3px] border-white shadow-lg">
                                                            {chat.unreadCount}
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="text-left flex-1 min-w-0">
                                                    <div className="flex justify-between items-center mb-1">
                                                        <p className="font-black text-gray-800 tracking-tight truncate">{chat.sellerName}</p>
                                                        <span className="text-[9px] font-black text-gray-300 uppercase shrink-0">
                                                            {new Date(chat.lastMessage.createdAt).toLocaleDateString()}
                                                        </span>
                                                    </div>
                                                    <p className="text-xs font-semibold text-gray-400 truncate">
                                                        {chat.lastMessage.senderModel === 'User' ? <span className="text-indigo-500 font-bold mr-1">YOU:</span> : ''}
                                                        {chat.lastMessage.message || 'Shared an attachment'}
                                                    </p>
                                                </div>
                                                <div className="text-gray-300 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all">
                                                    <ChevronRight size={20} />
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center justify-center h-full text-center p-10">
                                        <div className="w-24 h-24 bg-gray-100 rounded-[2.5rem] flex items-center justify-center mb-6 text-gray-300">
                                            <Search size={40} />
                                        </div>
                                        <h4 className="font-black text-gray-800 uppercase tracking-widest text-sm mb-2">No Results Found</h4>
                                        <p className="text-xs font-semibold text-gray-400 leading-relaxed">We couldn't find any sellers matching your search query.</p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default AdminSellerChatBot;
