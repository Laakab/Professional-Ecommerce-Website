const mongoose = require('mongoose');

const customerMessageSellerSchema = new mongoose.Schema({
    senderId: {
        type: String,
        required: true
    },
    receiverId: {
        type: String, // Can be storeId or sellerId or customerId
        required: true
    },
    storeId: {
        type: String,
        required: true
    },
    message: {
        type: String,
        required: false // Optional if sending only image
    },
    images: [{
        type: String // URLs of uploaded images
    }],
    senderModel: {
        type: String,
        enum: ['Customer', 'Seller'],
        required: true
    },
    isRead: {
        type: Boolean,
        default: false
    },
    isDeleted: {
        type: Boolean,
        default: false
    },
    isEdited: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

module.exports = mongoose.model('CustomerMessageSeller', customerMessageSellerSchema, 'customer_messages_seller');
