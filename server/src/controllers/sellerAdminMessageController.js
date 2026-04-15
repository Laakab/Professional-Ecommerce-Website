const SellerMessageAdmin = require('../models/SellerMessageAdmin');
const User = require('../models/User');

// Send Message
exports.sendMessage = async (req, res) => {
    try {
        const { senderId, receiverId, message, senderModel, receiverModel, attachment } = req.body;

        let attachmentPath = attachment;
        if (req.file) {
            attachmentPath = `/uploads/${req.file.filename}`;
        }

        const newMessage = new SellerMessageAdmin({
            senderId,
            receiverId,
            message,
            senderModel,
            receiverModel,
            attachment: attachmentPath
        });

        const savedMessage = await newMessage.save();

        // Populate sender info for immediate frontend update if needed
        const populatedMessage = await SellerMessageAdmin.findById(savedMessage._id)
            .populate('senderId', 'fullName profileImage role shopName');

        res.status(201).json({ success: true, data: populatedMessage });
    } catch (error) {
        console.error("Error sending seller-admin message:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};

// Get Messages between Seller and Admin
exports.getMessages = async (req, res) => {
    try {
        const { sellerId, adminId } = req.params;

        const messages = await SellerMessageAdmin.find({
            $or: [
                { senderId: sellerId, receiverId: adminId },
                { senderId: adminId, receiverId: sellerId }
            ],
            isDeleted: false
        })
            .populate('senderId', 'fullName profileImage role shopName')
            .sort({ createdAt: 1 });

        res.status(200).json({ success: true, messages });
    } catch (error) {
        console.error("Error fetching messages:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};

// Update Message
exports.updateMessage = async (req, res) => {
    try {
        const { messageId } = req.params;
        const { message } = req.body;

        const updated = await SellerMessageAdmin.findByIdAndUpdate(
            messageId,
            { message, isEdited: true },
            { new: true }
        ).populate('senderId', 'fullName profileImage role shopName');

        res.status(200).json({ success: true, data: updated });
    } catch (error) {
        res.status(500).json({ success: false, message: "Error updating message" });
    }
};

// Delete Message (Soft Delete)
exports.deleteMessage = async (req, res) => {
    try {
        const { messageId } = req.params;
        await SellerMessageAdmin.findByIdAndUpdate(messageId, { isDeleted: true });
        res.status(200).json({ success: true, message: "Message deleted" });
    } catch (error) {
        res.status(500).json({ success: false, message: "Error deleting message" });
    }
};

// Get list of Sellers who have messaged (for Admin view)
exports.getChatListForAdmin = async (req, res) => {
    try {
        // Find unique sellers from messages
        const chatSellers = await SellerMessageAdmin.aggregate([
            { $match: { isDeleted: false } },
            { $sort: { createdAt: -1 } },
            {
                $group: {
                    _id: {
                        $cond: [
                            { $eq: ["$senderModel", "Seller"] },
                            "$senderId",
                            "$receiverId"
                        ]
                    },
                    lastMessage: { $first: "$$ROOT" },
                    unreadCount: {
                        $sum: {
                            $cond: [
                                { $and: [{ $eq: ["$senderModel", "Seller"] }, { $eq: ["$isRead", false] }] },
                                1,
                                0
                            ]
                        }
                    }
                }
            }
        ]);

        const populatedList = await Promise.all(chatSellers.map(async (item) => {
            const seller = await User.findById(item._id).select('fullName profileImage shopName storeId');
            if (!seller) return null;
            return {
                sellerId: seller._id,
                sellerName: seller.shopName || seller.fullName,
                sellerImage: seller.profileImage,
                lastMessage: item.lastMessage,
                unreadCount: item.unreadCount
            };
        }));

        res.status(200).json({ success: true, chatList: populatedList.filter(i => i !== null) });
    } catch (error) {
        console.error("Error fetching admin chat list:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};

// Get Platform Admin (for Sellers to find who to message)
exports.getPlatformAdmin = async (req, res) => {
    try {
        const admin = await User.findOne({ role: 'admin' }).select('fullName profileImage _id');
        if (!admin) return res.status(404).json({ success: false, message: "Admin not found" });
        res.status(200).json({ success: true, admin });
    } catch (error) {
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};

// Mark messages as read
exports.markAsRead = async (req, res) => {
    try {
        const { sellerId, adminId, readerId } = req.body;

        await SellerMessageAdmin.updateMany(
            {
                $or: [
                    { senderId: sellerId, receiverId: adminId },
                    { senderId: adminId, receiverId: sellerId }
                ],
                receiverId: readerId,
                isRead: false
            },
            { $set: { isRead: true } }
        );

        res.status(200).json({ success: true, message: "Messages marked as read" });
    } catch (error) {
        console.error("Error marking messages as read:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};
