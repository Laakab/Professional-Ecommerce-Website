const mongoose = require("mongoose");

const storeProfileSchema = new mongoose.Schema(
    {
        fullName: { type: String, trim: true },
        role: { type: String, default: 'Store Owner' },
        profilePhoto: { type: String },
        isVerified: { type: Boolean, default: false },
        accountStatus: { type: String, default: 'active', enum: ['active', 'suspended', 'inactive'] },
        email: { type: String, trim: true },
        phone: { type: String, trim: true },
        cnic: { type: String, trim: true },
        gender: { type: String },
        dateOfBirth: { type: String }, // Or Date
        storeName: { type: String, trim: true },
        storeLogo: { type: String },
        storeCategory: { type: String },
        storeDescription: { type: String },
        storeCreatedDate: { type: String }, // Or Date
        businessRegNumber: { type: String },
        country: { type: String },
        city: { type: String },
        storeAddress: { type: String },
        operationalZones: { type: [String], default: [] },

        // Stats/metrics (could be computed, but storing here as per request implies persistence)
        totalProducts: { type: Number, default: 0 },
        activeProducts: { type: Number, default: 0 },
        totalOrders: { type: Number, default: 0 },
        completedOrders: { type: Number, default: 0 },
        pendingOrders: { type: Number, default: 0 },
        storeRating: { type: Number, default: 0 },

        // Financial
        bankName: { type: String },
        accountHolderName: { type: String },
        accountNumber: { type: String },
        payoutCycle: { type: String },
        totalEarnings: { type: Number, default: 0 },

        username: { type: String },
        // accountCreated and lastLogin handled by timestamps or User model usually, but adding per request
        lastLogin: { type: Date },

        // Security & Verification
        twoFactorEnabled: { type: Boolean, default: false },
        identityVerified: { type: Boolean, default: false },
        businessVerified: { type: Boolean, default: false },
        complianceStatus: { type: String, default: 'compliant' },
        trustScore: { type: Number, default: 0 },

        // Notifications
        orderNotifications: { type: Boolean, default: true },
        emailAlerts: { type: Boolean, default: true },
        systemMessages: { type: Boolean, default: true },

        sellerId: {
            type: mongoose.Schema.ObjectId,
            ref: 'User',
            required: true
        },
        storeId: {
            type: String,
            required: true
        }
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("StoreProfile", storeProfileSchema, "store_profile");
