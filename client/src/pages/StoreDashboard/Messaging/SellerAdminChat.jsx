import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Send,
    Smile,
    Image as ImageIcon,
    MoreVertical,
    Trash2,
    Edit2,
    X,
    Check,
    User,
    Shield,
    MessageCircle,
    Info
} from 'lucide-react';

const SellerAdminChat = () => {
    const [adminUser, setAdminUser] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [showEmojis, setShowEmojis] = useState(false);
    const [editingMessage, setEditingMessage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const seller = JSON.parse(localStorage.getItem('user')) || {};
    const messagesEndRef = useRef(null);
    const fileInputRef = useRef(null);

    const emojis = ['👍', '❤️', '😂', '😮', '😢', '😡', '🙏', '🔥', '👏', '✅', '❌', '📢', '💰', '📦', '🚚'];

    useEffect(() => {
        fetchAdminAndMessages();
        const interval = setInterval(fetchAdminAndMessages, 5000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const getSafeId = (userObj) => {
        if (!userObj) return null;
        if (typeof userObj === 'string') return userObj;
        return (userObj._id || userObj.id || null)?.toString();
    };

    const currentSellerId = getSafeId(seller);

    const fetchAdminAndMessages = async () => {
        try {
            if (!currentSellerId) {
                console.error("No seller ID found in session");
                return;
            }

            // Get Admin User
            const adminRes = await fetch('/api/seller-admin-messages/get-admin');
            const data = await adminRes.json();

            let targetAdminId = null;
            if (data.success && data.admin) {
                setAdminUser(data.admin);
                targetAdminId = getSafeId(data.admin);
            }

            if (targetAdminId) {
                const msgRes = await fetch(`/api/seller-admin-messages/messages/${currentSellerId}/${targetAdminId}`);
                const msgData = await msgRes.json();
                if (msgData.success && Array.isArray(msgData.messages)) {
                    setMessages(msgData.messages);
                }
            }
        } catch (error) {
            console.error("Error fetching admin/messages:", error);
        }
    };

    const handleSendMessage = async (e) => {
        if (e && e.preventDefault) e.preventDefault();
        if ((!newMessage.trim() && !imagePreview) || !adminUser) return;

        setIsLoading(true);
        try {
            const payload = {
                senderId: seller._id || seller.id,
                receiverId: adminUser._id,
                message: newMessage,
                senderModel: 'Seller',
                receiverModel: 'User',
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
            }
        } catch (error) {
            console.error("Error sending message:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleUpdateMessage = async (e) => {
        if (e && e.preventDefault) e.preventDefault();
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
                setMessages(messages.filter(m => m._id !== messageId));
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

    return (
        <div className="flex h-[calc(100vh-140px)] bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 max-w-5xl mx-auto">
            {/* Sidebar - Info */}
            <div className="hidden lg:flex w-72 border-r border-gray-100 flex-col bg-gray-50/50 p-6">
                <div className="text-center mb-8">
                    <div className="w-20 h-20 bg-indigo-600 rounded-2xl mx-auto mb-4 flex items-center justify-center text-white shadow-lg shadow-indigo-600/20">
                        <Shield size={40} />
                    </div>
                    <h2 className="text-xl font-black text-gray-800">Support Center</h2>
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mt-1">Dedicated Admin Help</p>
                </div>

                <div className="space-y-4">
                    <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                        <h4 className="font-bold text-gray-800 text-sm mb-1 flex items-center gap-2">
                            <Info size={14} className="text-indigo-600" />
                            Compliance
                        </h4>
                        <p className="text-[10px] text-gray-500 leading-relaxed font-medium">Please ensure all communications follow platform guidelines and seller agreements.</p>
                    </div>
                    <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm text-center">
                        <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Average Response Time</p>
                        <p className="text-xl font-black text-gray-800">2-4 Hours</p>
                    </div>
                </div>

                <div className="mt-auto">
                    <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                        <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider mb-2">Your Profile</p>
                        <div className="flex items-center gap-3">
                            <img src={seller.profileImage || 'https://via.placeholder.com/40'} className="w-8 h-8 rounded-lg object-cover" />
                            <div className="min-w-0">
                                <p className="text-xs font-bold text-gray-800 truncate">{seller.shopName || seller.fullName}</p>
                                <p className="text-[9px] text-gray-500 truncate">{seller.email}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 flex flex-col bg-white">
                {/* Chat Header */}
                <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-gray-600 relative">
                            <User size={24} />
                            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></span>
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-800">{adminUser ? adminUser.fullName : 'Support Administrator'}</h3>
                            <p className="text-[10px] font-bold text-green-600 uppercase tracking-widest leading-none">Online - System Support</p>
                        </div>
                    </div>
                    <button className="lg:hidden p-2 hover:bg-gray-50 rounded-lg text-gray-400">
                        <MoreVertical size={20} />
                    </button>
                </div>

                {/* Messages Content */}
                <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-4 bg-gray-50/30">
                    {messages.length === 0 && (
                        <div className="text-center py-20">
                            <div className="w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center mx-auto mb-4 text-indigo-600">
                                <MessageCircle size={32} />
                            </div>
                            <h3 className="font-bold text-gray-800">Start a Conversation</h3>
                            <p className="text-xs text-gray-500 max-w-xs mx-auto mt-2">Have a question or need technical support? Send a message to the administrator.</p>
                        </div>
                    )}
                    {messages.map((msg, idx) => {
                        if (!msg) return null;
                        const senderId = getSafeId(msg.senderId);
                        const isMe = senderId === currentSellerId;
                        return (
                            <div key={msg._id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[75%] group`}>
                                    <div className="flex items-center gap-2 mb-1 px-2">
                                        {!isMe && (
                                            <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-tighter">Admin Response</span>
                                        )}
                                        <span className="text-[10px] font-medium text-gray-300">
                                            {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                    </div>

                                    <div className={`relative px-4 py-3 rounded-2xl shadow-sm ${isMe
                                        ? 'bg-indigo-600 text-white rounded-tr-none'
                                        : 'bg-white text-gray-800 rounded-tl-none border border-gray-100'
                                        }`}>
                                        {msg.attachment && (
                                            <img
                                                src={msg.attachment}
                                                className="w-full max-h-60 object-cover rounded-lg mb-2"
                                                alt="Attachment"
                                            />
                                        )}
                                        <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.message}</p>

                                        {msg.isEdited && (
                                            <span className={`text-[8px] font-bold uppercase mt-1 block opacity-50`}>Edited</span>
                                        )}

                                        {isMe && (
                                            <div className="absolute right-full top-0 mr-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button
                                                    onClick={() => {
                                                        setEditingMessage(msg);
                                                        setNewMessage(msg.message);
                                                    }}
                                                    className="p-1.5 bg-white shadow-md border border-gray-100 rounded-lg text-gray-400 hover:text-indigo-600"
                                                >
                                                    <Edit2 size={12} />
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteMessage(msg._id)}
                                                    className="p-1.5 bg-white shadow-md border border-gray-100 rounded-lg text-gray-400 hover:text-red-600"
                                                >
                                                    <Trash2 size={12} />
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 border-t border-gray-100 bg-white">
                    <AnimatePresence>
                        {imagePreview && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                className="mb-4 relative w-24 h-24"
                            >
                                <img src={imagePreview} className="w-full h-full object-cover rounded-xl border-2 border-indigo-100 shadow-md" alt="" />
                                <button
                                    onClick={() => setImagePreview(null)}
                                    className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full"
                                >
                                    <X size={12} />
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <form onSubmit={editingMessage ? handleUpdateMessage : handleSendMessage} className="flex flex-col gap-2">
                        {editingMessage && (
                            <div className="flex items-center justify-between bg-indigo-50 px-3 py-1 rounded-lg border border-indigo-100">
                                <p className="text-[10px] text-indigo-600 font-bold uppercase tracking-wider">Editing Message</p>
                                <button type="button" onClick={() => { setEditingMessage(null); setNewMessage(''); }} className="text-gray-400 text-[10px]">Cancel</button>
                            </div>
                        )}

                        <div className="flex items-end gap-3">
                            <div className="flex-1 relative">
                                <textarea
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    placeholder="Need help? Ask admin here..."
                                    className="w-full pl-4 pr-12 py-3 bg-gray-50 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none text-sm resize-none h-12"
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' && !e.shiftKey) {
                                            e.preventDefault();
                                            editingMessage ? handleUpdateMessage() : handleSendMessage();
                                        }
                                    }}
                                />
                                <div className="absolute right-3 bottom-3 flex items-center gap-2">
                                    <div className="relative">
                                        <button
                                            type="button"
                                            onClick={() => setShowEmojis(!showEmojis)}
                                            className="text-gray-400 hover:text-indigo-600"
                                        >
                                            <Smile size={18} />
                                        </button>
                                        <AnimatePresence>
                                            {showEmojis && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: -10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: -10 }}
                                                    className="absolute bottom-full right-0 mb-4 bg-white p-2 rounded-xl shadow-2xl border border-gray-100 flex flex-wrap gap-2 w-40 z-50"
                                                >
                                                    {emojis.map(e => (
                                                        <button
                                                            key={e}
                                                            type="button"
                                                            onClick={() => addEmoji(e)}
                                                            className="text-base hover:scale-125 transition-transform"
                                                        >
                                                            {e}
                                                        </button>
                                                    ))}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => fileInputRef.current.click()}
                                        className="text-gray-400 hover:text-indigo-600"
                                    >
                                        <ImageIcon size={18} />
                                    </button>
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        className="hidden"
                                        onChange={handleImageUpload}
                                        accept="image/*"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading || (!newMessage.trim() && !imagePreview)}
                                className="w-12 h-12 bg-indigo-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-600/30 hover:bg-indigo-700 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <Send size={20} className="pointer-events-none" />
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default SellerAdminChat;
