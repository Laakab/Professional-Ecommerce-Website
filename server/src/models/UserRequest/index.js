const mongoose = require("mongoose");

const userRequestSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: true,
            trim: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true,
        },
        password: {
            type: String,
            required: true,
        },
        phone: {
            type: String,
            required: true,
        },
        address: {
            type: String,
            required: true,
        },
        role: {
            type: String,
            required: true,
            enum: ["seller", "delivery"],
        },
        status: {
            type: String,
            enum: ["pending", "accepted", "rejected"],
            default: "pending",
        },

        // Seller Specific Fields
        shopName: {
            type: String,
        },
        shopAddress: {
            type: String,
        },
        businessType: {
            type: String,
        },
        taxNumber: {
            type: String,
        },
        storeId: {
            type: String,
        },

        // Delivery Specific Fields
        vehicleType: {
            type: String,
        },
        licenseNumber: {
            type: String,
        },
        cnic: {
            type: String,
        },
        deliveryArea: {
            type: String,
        },
    },
    {
        timestamps: true,
    }
);

const UserRequest = mongoose.model("UserRequest", userRequestSchema, "user_request");
module.exports = UserRequest;
