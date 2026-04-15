const CustomerMessageSeller = require('../../models/CustomerMessageSeller');
const User = require('../../models/User'); // Assuming User model exists for names/profiles

// Send a message
exports.sendMessage = async (req, res) => {
    try {
        const { senderId, receiverId, storeId, message, senderModel, images } = req.body;

        // If files are uploaded via multer
        let imagePaths = [];
        if (req.files && req.files.length > 0) {
            imagePaths = req.files.map(file => `/uploads/${file.filename}`);
        } else if (images) {
            // If images are passed as URLs (array or string)
            imagePaths = Array.isArray(images) ? images : [images];
        }

        const newMessage = new CustomerMessageSeller({
            senderId,
            receiverId,
            storeId,
            message,
            images: imagePaths,
            senderModel
        });

        const savedMessage = await newMessage.save();
        res.status(201).json({ success: true, message: savedMessage });
    } catch (error) {
        console.error("Error sending message:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};

// Get conversation between a customer and a store
exports.getConversation = async (req, res) => {
    try {
        const { customerId, storeId } = req.params;

        const messages = await CustomerMessageSeller.find({
            storeId: storeId,
            $or: [
                { senderId: customerId },
                { receiverId: customerId }
            ],
            isDeleted: false
        }).sort({ createdAt: 1 });

        res.status(200).json({ success: true, messages });
    } catch (error) {
        console.error("Error fetching conversation:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};

// Get unique conversations for a seller (Store)
exports.getSellerConversations = async (req, res) => {
    try {
        const { storeId } = req.params;

        // Find all messages involving this store
        // We need to group by customerId to get unique chats
        // Aggregation to get the last message and customer details
        const conversations = await CustomerMessageSeller.aggregate([
            { $match: { storeId: storeId, isDeleted: false } }, // Match store
            { $sort: { createdAt: -1 } }, // Sort by latest
            {
                $group: {
                    _id: {
                        $cond: [
                            { $eq: ["$senderModel", "Customer"] },
                            "$senderId",
                            "$receiverId"
                        ]
                    },
                    lastMessage: { $first: "$$ROOT" },
                    unreadCount: {
                        $sum: {
                            $cond: [
                                { $and: [{ $eq: ["$senderModel", "Customer"] }, { $eq: ["$isRead", false] }] },
                                1,
                                0
                            ]
                        }
                    }
                }
            }
        ]);

        // Populate customer details manually (since aggregation doesn't support populate easily across databases or implies strict schema)
        // Assuming User model holds customer info.
        // If User model is not available or uses different IDs, this might need adjustment.
        // We'll traverse and fetch user details.

        const populatedConversations = await Promise.all(conversations.map(async (conv) => {
            const customer = await User.findById(conv._id).select('name fullName email profileImage avatar');
            // Handle different field names for name/image
            return {
                customerId: conv._id,
                customerName: customer ? (customer.fullName || customer.name) : 'Unknown Customer',
                customerImage: customer ? (customer.profileImage || customer.image || customer.avatar) : null,
                lastMessage: conv.lastMessage,
                unreadCount: conv.unreadCount
            };
        }));

        // Sort by last message time
        populatedConversations.sort((a, b) => new Date(b.lastMessage.createdAt) - new Date(a.lastMessage.createdAt));

        res.status(200).json({ success: true, conversations: populatedConversations });
    } catch (error) {
        console.error("Error fetching seller conversations:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};

// Delete Message (Soft Delete)
exports.deleteMessage = async (req, res) => {
    try {
        const { messageId } = req.params;
        // Ideally check ownership/permissions here
        await CustomerMessageSeller.findByIdAndUpdate(messageId, { isDeleted: true });
        res.status(200).json({ success: true, message: "Message deleted" });
    } catch (error) {
        res.status(500).json({ success: false, message: "Error deleting message" });
    }
};

// Update Message
exports.updateMessage = async (req, res) => {
    try {
        const { messageId } = req.params;
        const { message } = req.body;

        const updated = await CustomerMessageSeller.findByIdAndUpdate(
            messageId,
            { message, isEdited: true },
            { new: true }
        );
        res.status(200).json({ success: true, data: updated });
    } catch (error) {
        res.status(500).json({ success: false, message: "Error updating message" });
    }
};
