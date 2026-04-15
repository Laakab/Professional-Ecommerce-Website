const mongoose = require("mongoose");

const deliveryProfileSchema = new mongoose.Schema(
    {
        deliveryBoyId: {
            type: mongoose.Schema.ObjectId,
            ref: 'User',
            required: true
        },
        fullName: { type: String, trim: true },
        email: { type: String, trim: true },
        phone: { type: String, trim: true },
        profilePhoto: { type: String },

        // Personal Info
        cnic: { type: String, trim: true },
        gender: { type: String },
        dateOfBirth: { type: String }, // Stored as string or Date
        bloodGroup: { type: String },

        // Address
        country: { type: String },
        city: { type: String },
        address: { type: String },

        // Delivery Specifics
        deliveryZone: { type: String },
        preferredArea: { type: String },

        // Vehicle
        vehicleType: { type: String, default: 'bike' },
        vehicleRegNumber: { type: String },
        drivingLicense: { type: String },
        licenseExpiry: { type: String },
        vehicleOwnership: { type: String },

        // Account/Status
        role: { type: String, default: 'Delivery Partner' },
        availability: { type: String, default: 'online' }, // online, offline
        accountStatus: { type: String, default: 'active' },

        // Verification Statuses
        idVerified: { type: Boolean, default: false },
        licenseVerified: { type: Boolean, default: false },
        vehicleVerified: { type: Boolean, default: false },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("DeliveryProfile", deliveryProfileSchema, "delivery_profile");
