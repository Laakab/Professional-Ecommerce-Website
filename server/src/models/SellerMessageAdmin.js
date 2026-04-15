const mongoose = require('mongoose');

const sellerMessageAdminSchema = new mongoose.Schema({
    senderId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    receiverId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    message: {
        type: String,
        required: false
    },
    attachment: {
        type: String // To store image URL
    },
    senderModel: {
        type: String,
        enum: ['User', 'Seller'], // User can be Admin
        required: true
    },
    receiverModel: {
        type: String,
        enum: ['User', 'Seller'],
        required: true
    },
    isRead: {
        type: Boolean,
        default: false
    },
    isEdited: {
        type: Boolean,
        default: false
    },
    isDeleted: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

module.exports = mongoose.model('SellerMessageAdmin', sellerMessageAdminSchema, 'sellers_messages_admin');
