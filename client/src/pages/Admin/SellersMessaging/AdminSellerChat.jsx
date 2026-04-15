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
    Search,
    User,
    Store,
    MessageCircle
} from 'lucide-react';

const AdminSellerChat = () => {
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

    const emojis = ['👍', '❤️', '😂', '😮', '😢', '😡', '🙏', '🔥', '👏', '✅', '❌', '📢', '💰', '📦', '🚚'];

    useEffect(() => {
        fetchChatList();
        const interval = setInterval(fetchChatList, 10000);
        return () => clearInterval(interval);
    }, []);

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

    const getSafeId = (userObj) => {
        if (!userObj) return null;
        if (typeof userObj === 'string') return userObj;
        return (userObj._id || userObj.id || null)?.toString();
    };

    const currentAdminId = getSafeId(admin);

    const fetchChatList = async () => {
        try {
            const response = await fetch('/api/seller-admin-messages/admin/chat-list');
            const data = await response.json();
            if (data.success) {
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
            }
        } catch (error) {
            console.error("Error fetching messages:", error);
        }
    };

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!newMessage.trim() && !imagePreview) return;

        try {
            const payload = {
                senderId: admin._id || admin.id,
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
                setMessages([...messages, data.data]);
            }
        } catch (error) {
            console.error("Error sending message:", error);
        }
    };

    const handleUpdateMessage = async () => {
        if (!editingMessage || !newMessage.trim()) return;

        try {
            const response = await fetch(`/api/seller-admin-messages/update/${editingMessage._id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: newMessage })
            });

            const data = await response.json();
            if (data.success) {
                setMessages(messages.map(m => m._id === editingMessage._id ? data.data : m));
                setEditingMessage(null);
                setNewMessage('');
            }
        } catch (error) {
            console.error("Error updating message:", error);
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

    const filteredChatList = chatList.filter(chat =>
        chat.sellerName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="flex h-[calc(100vh-140px)] bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
            {/* Sidebar - Seller List */}
            <div className="w-80 border-r border-gray-100 flex flex-col bg-gray-50/50">
                <div className="p-6 pb-4">
                    <h2 className="text-xl font-black text-gray-800 mb-4">Seller Messages</h2>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search sellers..."
                            className="w-full pl-10 pr-4 py-2 bg-white rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 transition-all text-sm outline-none"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2">
                    {filteredChatList.map((chat) => (
                        <button
                            key={chat.sellerId}
                            onClick={() => setSelectedSeller(chat)}
                            className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all ${selectedSeller?.sellerId === chat.sellerId
                                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
                                : 'hover:bg-white text-gray-600'
                                }`}
                        >
                            <div className="relative flex-shrink-0">
                                <img
                                    src={chat.sellerImage || 'https://via.placeholder.com/40'}
                                    alt={chat.sellerName}
                                    className="w-12 h-12 rounded-xl object-cover border-2 border-white"
                                />
                                {chat.unreadCount > 0 && (
                                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                                        {chat.unreadCount}
                                    </span>
                                )}
                            </div>
                            <div className="text-left min-w-0 flex-1">
                                <p className="font-bold text-sm truncate">{chat.sellerName}</p>
                                <p className={`text-xs truncate opacity-70 ${selectedSeller?.sellerId === chat.sellerId ? 'text-indigo-100' : 'text-gray-500'}`}>
                                    {chat.lastMessage.message || 'Sent an image'}
                                </p>
                            </div>
                        </button>
                    ))}
                    {filteredChatList.length === 0 && (
                        <div className="text-center py-10">
                            <MessageCircle className="mx-auto text-gray-300 mb-3" size={40} />
                            <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">No conversations found</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 flex flex-col bg-white">
                {selectedSeller ? (
                    <>
                        {/* Chat Header */}
                        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <img
                                    src={selectedSeller.sellerImage || 'https://via.placeholder.com/40'}
                                    className="w-10 h-10 rounded-xl object-cover"
                                    alt=""
                                />
                                <div>
                                    <h3 className="font-bold text-gray-800">{selectedSeller.sellerName}</h3>
                                    <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest leading-none">Verified Seller</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <button className="p-2 hover:bg-gray-50 rounded-lg text-gray-400 transition-colors">
                                    <MoreVertical size={20} />
                                </button>
                            </div>
                        </div>

                        {/* Messages Content */}
                        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-4 bg-gray-50/30">
                            {messages.map((msg, idx) => {
                                if (!msg) return null;
                                const senderId = getSafeId(msg.senderId);
                                const isMe = senderId === currentAdminId;
                                return (
                                    <div key={msg._id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                                        <div className={`max-w-[70%] group`}>
                                            <div className="flex items-center gap-2 mb-1 px-2">
                                                {!isMe && (
                                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">
                                                        {msg.senderId.fullName}
                                                    </span>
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

                                                {/* Actions Overlay */}
                                                {isMe && (
                                                    <div className="absolute right-full top-0 mr-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                        <button
                                                            onClick={() => {
                                                                setEditingMessage(msg);
                                                                setNewMessage(msg.message);
                                                            }}
                                                            className="p-1.5 bg-white shadow-md border border-gray-100 rounded-lg text-gray-400 hover:text-indigo-600 transition-colors"
                                                        >
                                                            <Edit2 size={14} />
                                                        </button>
                                                        <button
                                                            onClick={() => handleDeleteMessage(msg._id)}
                                                            className="p-1.5 bg-white shadow-md border border-gray-100 rounded-lg text-gray-400 hover:text-red-600 transition-colors"
                                                        >
                                                            <Trash2 size={14} />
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
                                        className="mb-4 relative w-32 h-32"
                                    >
                                        <img src={imagePreview} className="w-full h-full object-cover rounded-2xl border-2 border-indigo-100 shadow-lg" alt="" />
                                        <button
                                            onClick={() => setImagePreview(null)}
                                            className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full shadow-lg"
                                        >
                                            <X size={14} />
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <div className="flex flex-col gap-2">
                                {editingMessage && (
                                    <div className="flex items-center justify-between bg-indigo-50 px-3 py-1.5 rounded-lg border border-indigo-100">
                                        <p className="text-xs text-indigo-600 font-bold flex items-center gap-2">
                                            <Edit2 size={12} /> Editing Message
                                        </p>
                                        <button onClick={() => { setEditingMessage(null); setNewMessage(''); }} className="text-indigo-600 italic text-[10px]">Cancel</button>
                                    </div>
                                )}

                                <div className="flex items-end gap-3">
                                    <div className="flex-1 relative">
                                        <textarea
                                            value={newMessage}
                                            onChange={(e) => setNewMessage(e.target.value)}
                                            placeholder="Type a message..."
                                            className="w-full pl-4 pr-12 py-3 bg-gray-50 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none text-sm resize-none h-12 custom-scrollbar"
                                            onKeyPress={(e) => {
                                                if (e.key === 'Enter' && !e.shiftKey) {
                                                    e.preventDefault();
                                                    editingMessage ? handleUpdateMessage() : handleSendMessage(e);
                                                }
                                            }}
                                        />
                                        <div className="absolute right-3 bottom-3 flex items-center gap-2">
                                            <div className="relative">
                                                <button
                                                    onClick={() => setShowEmojis(!showEmojis)}
                                                    className="text-gray-400 hover:text-indigo-600 transition-colors"
                                                >
                                                    <Smile size={20} />
                                                </button>
                                                <AnimatePresence>
                                                    {showEmojis && (
                                                        <motion.div
                                                            initial={{ opacity: 0, scale: 0.9, y: -10 }}
                                                            animate={{ opacity: 1, scale: 1, y: 0 }}
                                                            exit={{ opacity: 0, scale: 0.9, y: -10 }}
                                                            className="absolute bottom-full right-0 mb-4 bg-white p-3 rounded-2xl shadow-2xl border border-gray-100 flex flex-wrap gap-2 w-48 z-50"
                                                        >
                                                            {emojis.map(e => (
                                                                <button
                                                                    key={e}
                                                                    onClick={() => addEmoji(e)}
                                                                    className="text-lg hover:scale-125 transition-transform"
                                                                >
                                                                    {e}
                                                                </button>
                                                            ))}
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </div>
                                            <button
                                                onClick={() => fileInputRef.current.click()}
                                                className="text-gray-400 hover:text-indigo-600 transition-colors"
                                            >
                                                <ImageIcon size={20} />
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
                                        onClick={editingMessage ? handleUpdateMessage : handleSendMessage}
                                        className="w-12 h-12 bg-indigo-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-600/30 hover:bg-indigo-700 active:scale-95 transition-all"
                                    >
                                        <Send size={20} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center bg-gray-50/30 p-10 text-center">
                        <div className="w-24 h-24 bg-white rounded-3xl shadow-xl flex items-center justify-center mb-6 text-indigo-600 ring-8 ring-indigo-50">
                            <MessageCircle size={48} />
                        </div>
                        <h3 className="text-2xl font-black text-gray-800 mb-2">Internal Support Channel</h3>
                        <p className="text-gray-500 max-w-sm mb-8">Select a seller from the left to start communicating directly with them. You can manage their inquiries, provide assistance, and share updates.</p>
                        <div className="grid grid-cols-2 gap-4 w-full max-w-md">
                            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm text-left">
                                <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center text-green-600 mb-3">
                                    <Check size={18} />
                                </div>
                                <h4 className="font-bold text-gray-800 text-sm">Update Inquiries</h4>
                                <p className="text-[10px] text-gray-500 font-medium">Clear communication builds strong seller relations.</p>
                            </div>
                            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm text-left">
                                <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 mb-3">
                                    <ImageIcon size={18} />
                                </div>
                                <h4 className="font-bold text-gray-800 text-sm">Visual Support</h4>
                                <p className="text-[10px] text-gray-500 font-medium">Share screenshots and guides instantly.</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminSellerChat;
