const mongoose = require("mongoose");

const adminProfileSchema = new mongoose.Schema(
    {
        fullName: { type: String, trim: true },
        role: { type: String, default: 'Super Admin' },
        avatar: { type: String },
        isVerified: { type: Boolean, default: false },
        accountStatus: { type: String, default: 'active', enum: ['active', 'suspended', 'inactive'] },
        email: { type: String, trim: true },
        phone: { type: String, trim: true },
        gender: { type: String },
        dateOfBirth: { type: String },
        country: { type: String },
        city: { type: String },
        adminLevel: { type: String, default: 'Level 1' },
        accessScope: { type: String, default: 'Full Control' },
        allowedModules: { type: [String], default: [] },
        username: { type: String },
        twoFactorEnabled: { type: Boolean, default: false },
        passwordStrength: { type: String, default: 'strong' },
        totalActions: { type: Number, default: 0 },
        recentActivities: [
            {
                action: String,
                time: String,
                module: String
            }
        ],
        managedCategories: { type: Number, default: 0 },
        managedStores: { type: Number, default: 0 },
        managedUsers: { type: Number, default: 0 },
        managedOrders: { type: Number, default: 0 },
        notificationEnabled: { type: Boolean, default: true },
        alertPreferences: { type: [String], default: [] },
        systemEmailEnabled: { type: Boolean, default: true },
        adminNotes: { type: String },
        accountRemarks: { type: String },
        internalTags: { type: [String], default: [] },
        adminId: {
            type: mongoose.Schema.ObjectId,
            ref: 'User',
            required: true,
            unique: true
        }
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("AdminProfile", adminProfileSchema, "admin_profile");
