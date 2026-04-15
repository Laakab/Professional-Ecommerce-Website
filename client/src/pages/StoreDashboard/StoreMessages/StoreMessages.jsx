import React, { useState, useEffect, useRef } from 'react';
import {
    Search,
    Send,
    Image as ImageIcon,
    MoreVertical,
    Phone,
    Video,
    Info,
    Smile,
    Paperclip,
    Check,
    CheckCheck,
    Clock,
    User,
    Trash2,
    Edit2,
    X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const StoreMessages = () => {
    const [conversations, setConversations] = useState([]);
    const [selectedChat, setSelectedChat] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const [editingMessage, setEditingMessage] = useState(null);
    const messagesEndRef = useRef(null);
    const fileInputRef = useRef(null);

    const user = JSON.parse(localStorage.getItem('user'));
    const storeId = user?.storeId || `store-${user?._id}`; // Fallback logic consistent with dashboard

    // Fetch conversations list
    const fetchConversations = async () => {
        try {
            const response = await fetch(`/api/messages/seller/conversations/${storeId}`);
            if (response.ok) {
                const data = await response.json();
                setConversations(data.conversations || []);
            }
        } catch (error) {
            console.error("Error fetching conversations:", error);
        } finally {
            setLoading(false);
        }
    };

    // Fetch messages for selected chat
    const fetchMessages = async (customerId) => {
        if (!customerId) return;
        try {
            const response = await fetch(`/api/messages/conversation/${storeId}/${customerId}`);
            if (response.ok) {
                const data = await response.json();
                setMessages(data.messages || []);
            }
        } catch (error) {
            console.error("Error fetching messages:", error);
        }
    };

    // Initial load and polling
    useEffect(() => {
        fetchConversations();
        const interval = setInterval(fetchConversations, 5000); // Poll every 5s for new chats
        return () => clearInterval(interval);
    }, [storeId]);

    // Poll messages when chat is selected
    useEffect(() => {
        if (selectedChat) {
            fetchMessages(selectedChat.customerId);
            const interval = setInterval(() => fetchMessages(selectedChat.customerId), 3000);
            return () => clearInterval(interval);
        }
    }, [selectedChat]);

    // Scroll to bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if ((!newMessage.trim() && !fileInputRef.current?.files?.length) || !selectedChat) return;

        const formData = new FormData();
        formData.append('senderId', user._id); // Seller ID
        formData.append('receiverId', selectedChat.customerId);
        formData.append('storeId', storeId);
        formData.append('message', newMessage);
        formData.append('senderModel', 'Seller');

        if (fileInputRef.current?.files?.length) {
            Array.from(fileInputRef.current.files).forEach(file => {
                formData.append('images', file);
            });
        }

        try {
            const endpoint = editingMessage
                ? `/api/messages/${editingMessage._id}` // Update
                : '/api/messages/send'; // Create

            const method = editingMessage ? 'PUT' : 'POST';

            // Adjust payload for update (JSON) vs create (FormData)
            // Note: Update usually doesn't handle new images in this simple implementation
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
                if (fileInputRef.current) fileInputRef.current.value = '';
                fetchMessages(selectedChat.customerId); // Refresh immediately
                fetchConversations(); // Update list order/preview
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

    const filteredConversations = conversations.filter(chat =>
        chat.customerName?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const formatTime = (dateString) => {
        return new Date(dateString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div className="flex h-[calc(100vh-8rem)] bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            {/* Sidebar List */}
            <div className="w-1/3 border-r border-gray-200 flex flex-col bg-gray-50/50">
                <div className="p-4 border-b border-gray-200 bg-white">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search chats..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-9 pr-4 py-2 bg-gray-100 border-none rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all text-sm outline-none"
                        />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto custom-scrollbar">
                    {loading ? (
                        <div className="p-4 text-center text-gray-500 text-sm">Loading chats...</div>
                    ) : filteredConversations.length === 0 ? (
                        <div className="p-8 text-center text-gray-400">
                            <p>No conversations yet</p>
                        </div>
                    ) : (
                        filteredConversations.map(chat => (
                            <div
                                key={chat.customerId}
                                onClick={() => setSelectedChat(chat)}
                                className={`p-4 flex gap-3 cursor-pointer transition-colors hover:bg-white ${selectedChat?.customerId === chat.customerId ? 'bg-white border-l-4 border-blue-600 shadow-sm' : 'border-l-4 border-transparent'}`}
                            >
                                <div className="relative">
                                    <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                                        {chat.customerImage ? (
                                            <img src={chat.customerImage} alt={chat.customerName} className="w-full h-full object-cover" />
                                        ) : (
                                            <User className="w-6 h-6 text-gray-400" />
                                        )}
                                    </div>
                                    {chat.unreadCount > 0 && (
                                        <div className="absolute -top-1 -right-1 w-5 h-5 bg-blue-600 text-white text-xs font-bold rounded-full flex items-center justify-center border-2 border-white">
                                            {chat.unreadCount}
                                        </div>
                                    )}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h3 className={`font-semibold text-sm truncate ${selectedChat?.customerId === chat.customerId ? 'text-blue-600' : 'text-gray-900'}`}>
                                            {chat.customerName}
                                        </h3>
                                        <span className="text-xs text-gray-500">{formatTime(chat.lastMessage.createdAt)}</span>
                                    </div>
                                    <p className="text-sm text-gray-500 truncate">
                                        {chat.lastMessage.senderModel === 'Seller' && <span className="text-blue-500 mr-1">You:</span>}
                                        {chat.lastMessage.message || (chat.lastMessage.images?.length ? 'Sent an image' : '')}
                                    </p>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Main Chat Area */}
            {selectedChat ? (
                <div className="flex-1 flex flex-col bg-[#eef2f6]"> {/* WhatsApp-like subtle background */}
                    {/* Chat Header */}
                    <div className="h-16 px-6 bg-white border-b border-gray-200 flex items-center justify-between shadow-sm z-10">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                                {selectedChat.customerImage ? (
                                    <img src={selectedChat.customerImage} alt={selectedChat.customerName} className="w-full h-full object-cover" />
                                ) : (
                                    <User className="w-6 h-6 text-gray-400" />
                                )}
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900">{selectedChat.customerName}</h3>
                                <p className="text-xs text-green-600 font-medium flex items-center gap-1">
                                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                    Online
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 text-gray-500">
                            <button className="hover:text-blue-600 transition-colors"><Search className="w-5 h-5" /></button>
                            <button className="hover:text-blue-600 transition-colors"><MoreVertical className="w-5 h-5" /></button>
                        </div>
                    </div>

                    {/* Messages List */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar" style={{ backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
                        {messages.map((msg, index) => {
                            const isMe = msg.senderModel === 'Seller';
                            return (
                                <div key={msg._id} className={`flex ${isMe ? 'justify-end' : 'justify-start'} group`}>
                                    <div className={`max-w-[70%] relative`}>
                                        <div
                                            className={`p-3 rounded-2xl shadow-sm relative ${isMe
                                                ? 'bg-blue-600 text-white rounded-tr-none'
                                                : 'bg-white text-gray-800 rounded-tl-none border border-gray-100'
                                                }`}
                                        >
                                            {/* Images */}
                                            {msg.images && msg.images.length > 0 && (
                                                <div className="mb-2 grid grid-cols-2 gap-1">
                                                    {msg.images.map((img, idx) => (
                                                        <img key={idx} src={img} alt="Shared" className="rounded-lg max-w-full h-auto object-cover" />
                                                    ))}
                                                </div>
                                            )}

                                            {/* Text */}
                                            <p className="text-sm dark:text-gray-100 whitespace-pre-wrap leading-relaxed">{msg.message}</p>

                                            {/* Metadata */}
                                            <div className={`flex items-center justify-end gap-1 mt-1 text-[10px] ${isMe ? 'text-blue-100' : 'text-gray-400'}`}>
                                                {msg.isEdited && <span className="italic">edited</span>}
                                                <span>{formatTime(msg.createdAt)}</span>
                                                {isMe && <CheckCheck className="w-3 h-3" />}
                                            </div>
                                        </div>

                                        {/* Actions (Update/Delete) for Seller */}
                                        {isMe && (
                                            <div className="absolute top-0 -left-16 hidden group-hover:flex items-center gap-1 bg-white shadow-md p-1 rounded-lg">
                                                <button
                                                    onClick={() => {
                                                        setEditingMessage(msg);
                                                        setNewMessage(msg.message);
                                                    }}
                                                    className="p-1.5 hover:bg-gray-100 rounded text-blue-600"
                                                >
                                                    <Edit2 className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteMessage(msg._id)}
                                                    className="p-1.5 hover:bg-gray-100 rounded text-red-500"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <div className="p-4 bg-white border-t border-gray-200">
                        {editingMessage && (
                            <div className="flex items-center justify-between bg-blue-50 px-4 py-2 rounded-t-lg text-sm text-blue-800 mb-2 border-l-4 border-blue-600">
                                <span>Editing message...</span>
                                <button onClick={() => { setEditingMessage(null); setNewMessage(''); }} className="hover:text-red-500"><X className="w-4 h-4" /></button>
                            </div>
                        )}
                        <form onSubmit={handleSendMessage} className="flex items-end gap-2">
                            <button
                                type="button"
                                className="p-3 text-gray-500 hover:bg-gray-100 rounded-full transition-colors"
                                onClick={() => fileInputRef.current.click()}
                            >
                                <Paperclip className="w-5 h-5" />
                            </button>
                            <input
                                type="file"
                                ref={fileInputRef}
                                className="hidden"
                                multiple
                                accept="image/*"
                                onChange={() => { if (fileInputRef.current.files.length) setNewMessage(prev => prev + " [Image Selected]"); }}
                            />

                            <div className="flex-1 bg-gray-100 rounded-2xl p-2 flex items-center gap-2 focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:bg-white transition-all border border-transparent focus-within:border-blue-200">
                                <Smile className="w-5 h-5 text-gray-400 ml-2" />
                                <input
                                    type="text"
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    placeholder="Type a message..."
                                    className="flex-1 bg-transparent border-none outline-none text-sm max-h-32 py-2"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={!newMessage.trim() && !fileInputRef.current?.files?.length}
                                className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-600/30 transition-all active:scale-95"
                            >
                                <Send className="w-5 h-5 ml-0.5" />
                            </button>
                        </form>
                    </div>
                </div>
            ) : (
                <div className="flex-1 flex flex-col items-center justify-center bg-gray-50/50 text-gray-500">
                    <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mb-6">
                        <User className="w-12 h-12 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">No Chat Selected</h3>
                    <p className="max-w-md text-center mt-2">Select a conversation from the sidebar to start messaging your customers.</p>
                </div>
            )}
        </div>
    );
};

export default StoreMessages;
