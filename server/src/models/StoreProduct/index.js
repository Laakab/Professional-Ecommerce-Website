const mongoose = require('mongoose');

const storeProductSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please enter product name'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Please enter product description']
    },
    price: {
        type: Number,
        required: [true, 'Please enter product price'],
        maxLength: [8, 'Price cannot exceed 8 characters']
    },
    discountPrice: {
        type: Number,
        default: 0
    },
    images: {
        type: [String],
        required: true
    },
    thumbnail: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: [true, 'Please enter product category']
    },
    subcategory: {
        type: String
    },
    stock: {
        type: Number,
        required: [true, 'Please enter product stock'],
        default: 1
    },
    sku: {
        type: String,
        required: true,
        unique: true
    },
    brand: {
        type: String
    },
    color: {
        type: String
    },
    sizes: {
        type: [String]
    },
    weight: {
        type: Number,
        default: 0
    },
    dimensions: {
        length: { type: Number, default: 0 },
        width: { type: Number, default: 0 },
        height: { type: Number, default: 0 }
    },
    taxPercentage: {
        type: Number,
        default: 0
    },
    shippingDetails: {
        type: String
    },
    isFeatured: {
        type: Boolean,
        default: false
    },
    status: {
        type: String,
        enum: ['active', 'inactive', 'draft'],
        default: 'active'
    },
    seoTitle: {
        type: String,
        trim: true
    },
    seoKeywords: {
        type: [String],
        default: []
    },
    seoDescription: {
        type: String,
        trim: true
    },
    sellerId: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    storeId: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('StoreProduct', storeProductSchema, 'store_products');
