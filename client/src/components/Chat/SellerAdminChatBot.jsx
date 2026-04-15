import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Send,
    Smile,
    Image as ImageIcon,
    X,
    User,
    Shield,
    Trash2,
    Edit2,
    Loader2
} from 'lucide-react';

const SellerAdminChatBot = ({ isOpen, onClose }) => {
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

    const emojis = ['👍', '❤️', '😂', '😮', '😢', '🔥', '✅', '❌', '📦', '💰'];

    const getSafeId = (userObj) => {
        if (!userObj) return null;
        if (typeof userObj === 'string') return userObj;
        return (userObj._id || userObj.id || null)?.toString();
    };

    const currentSellerId = getSafeId(seller);

    useEffect(() => {
        if (isOpen) {
            fetchAdminAndMessages();
            const interval = setInterval(fetchAdminAndMessages, 5000);
            return () => clearInterval(interval);
        }
    }, [isOpen]);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const fetchAdminAndMessages = async () => {
        try {
            if (!currentSellerId) return;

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

                    // Mark as read
                    await fetch('/api/seller-admin-messages/mark-read', {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            sellerId: currentSellerId,
                            adminId: targetAdminId,
                            readerId: currentSellerId
                        })
                    });
                }
            }
        } catch (error) {
            console.error("Error fetching admin/messages:", error);
        }
    };

    const handleSendMessage = async (e) => {
        if (e) e.preventDefault();
        if ((!newMessage.trim() && !imagePreview) || !adminUser) return;

        setIsLoading(true);
        try {
            const payload = {
                senderId: currentSellerId,
                receiverId: getSafeId(adminUser),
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

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20, x: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20, x: 20 }}
                    className="fixed bottom-24 right-6 w-[400px] h-[600px] bg-white rounded-3xl shadow-2xl z-[100] border border-gray-100 flex flex-col overflow-hidden"
                >
                    {/* Header */}
                    <div className="bg-indigo-600 p-5 flex justify-between items-center shadow-lg relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-16 translate-x-16 blur-2xl pointer-events-none" />

                        <div className="flex items-center gap-3 relative z-10">
                            <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center overflow-hidden border border-white/20 shadow-lg">
                                {adminUser?.profileImage ? (
                                    <img src={adminUser.profileImage} alt="Admin" className="w-full h-full object-cover" />
                                ) : (
                                    <Shield size={24} className="text-white" />
                                )}
                            </div>
                            <div>
                                <h3 className="text-white font-black text-lg leading-tight">
                                    {adminUser?.fullName || 'Platform Admin'}
                                </h3>
                                <div className="flex items-center gap-1.5">
                                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                                    <p className="text-indigo-100 text-[10px] font-black uppercase tracking-widest">Support Portal - Online</p>
                                </div>
                            </div>
                        </div>
                        <button onClick={onClose} className="text-white/80 hover:text-white transition-colors bg-white/10 p-2.5 rounded-xl border border-white/10">
                            <X size={20} />
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 p-5 overflow-y-auto custom-scrollbar space-y-4 bg-gray-50/50">
                        {messages.length === 0 && (
                            <div className="text-center py-10">
                                <div className="w-16 h-16 bg-white rounded-2xl shadow-md flex items-center justify-center mx-auto mb-4 text-indigo-600">
                                    <Shield size={32} />
                                </div>
                                <p className="text-sm font-bold text-gray-800">Need help?</p>
                                <p className="text-xs text-gray-500 mt-1">Start a chat with our admin team.</p>
                            </div>
                        )}
                        {messages.map((msg) => {
                            const isMe = getSafeId(msg.senderId) === currentSellerId;
                            return (
                                <div key={msg._id} className={`flex ${isMe ? 'justify-end' : 'justify-start'} group mb-4`}>
                                    <div className={`max-w-[80%] relative`}>
                                        <div className={`flex items-center gap-2 mb-1 px-1 ${isMe ? 'flex-row-reverse' : ''}`}>
                                            <span className="text-[10px] font-bold text-gray-400">
                                                {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </span>
                                        </div>
                                        <div className={`p-4 rounded-2xl shadow-sm relative ${isMe
                                            ? 'bg-indigo-600 text-white rounded-tr-none'
                                            : 'bg-white text-gray-800 shadow-sm border border-gray-100 rounded-tl-none'
                                            }`}>
                                            {msg.attachment && (
                                                <img src={msg.attachment} className="w-full max-h-48 object-cover rounded-xl mb-2" alt="" />
                                            )}
                                            <p className="text-sm font-medium leading-relaxed">{msg.message}</p>

                                            {msg.isEdited && <span className="text-[8px] font-bold uppercase mt-1 block opacity-50">Edited</span>}

                                            {isMe && (
                                                <div className="absolute right-0 top-0 -translate-y-full mb-1 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button onClick={() => { setEditingMessage(msg); setNewMessage(msg.message); }} className="p-1 bg-white shadow-sm border rounded hover:text-blue-600"><Edit2 size={10} /></button>
                                                    <button onClick={() => handleDeleteMessage(msg._id)} className="p-1 bg-white shadow-sm border rounded hover:text-red-600"><Trash2 size={10} /></button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <div className="p-4 bg-white border-t border-gray-100">
                        <AnimatePresence>
                            {imagePreview && (
                                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="mb-3 relative w-20 h-20">
                                    <img src={imagePreview} className="w-full h-full object-cover rounded-xl border-2 border-indigo-100 shadow-md" alt="" />
                                    <button onClick={() => setImagePreview(null)} className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full"><X size={10} /></button>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {editingMessage && (
                            <div className="flex items-center justify-between bg-indigo-50 px-3 py-1 mb-2 rounded-lg border border-indigo-100 text-[10px] text-indigo-600 font-bold uppercase">
                                <span>Editing Message</span>
                                <button onClick={() => { setEditingMessage(null); setNewMessage(''); }}><X size={10} /></button>
                            </div>
                        )}

                        <form onSubmit={editingMessage ? handleUpdateMessage : handleSendMessage} className="flex flex-col gap-2">
                            <div className="relative">
                                <textarea
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    placeholder="Type your message..."
                                    className="w-full pl-4 pr-12 py-3 bg-gray-50 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 transition-all outline-none text-sm resize-none h-12 custom-scrollbar"
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' && !e.shiftKey) {
                                            e.preventDefault();
                                            editingMessage ? handleUpdateMessage() : handleSendMessage();
                                        }
                                    }}
                                />
                                <div className="absolute right-3 bottom-2.5 flex items-center gap-2">
                                    <div className="relative">
                                        <button type="button" onClick={() => setShowEmojis(!showEmojis)} className="text-gray-400 hover:text-indigo-600 transition-colors">
                                            <Smile size={18} />
                                        </button>
                                        <AnimatePresence>
                                            {showEmojis && (
                                                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="absolute bottom-full right-0 mb-4 bg-white p-2 rounded-2xl shadow-2xl border border-gray-100 flex flex-wrap gap-2 w-40 z-[110]">
                                                    {emojis.map(e => <button key={e} type="button" onClick={() => addEmoji(e)} className="text-base hover:scale-125 transition-transform">{e}</button>)}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                    <button type="button" onClick={() => fileInputRef.current.click()} className="text-gray-400 hover:text-indigo-600 transition-colors">
                                        <ImageIcon size={18} />
                                    </button>
                                    <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageUpload} />
                                </div>
                            </div>
                            <button
                                type="submit"
                                disabled={isLoading || (!newMessage.trim() && !imagePreview)}
                                className="bg-indigo-600 text-white py-2.5 rounded-xl font-black uppercase tracking-widest text-xs hover:bg-indigo-700 transition-all shadow-lg active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
                            >
                                {isLoading ? (
                                    <Loader2 className="animate-spin" size={16} />
                                ) : (
                                    <>
                                        <span>Send Message</span>
                                        <Send size={14} />
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default SellerAdminChatBot;
