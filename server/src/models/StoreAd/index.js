const mongoose = require("mongoose");

const storeAdSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },
        description: {
            type: String,
            trim: true,
        },
        type: {
            type: String,
            trim: true,
        },
        placement: {
            type: String,
            trim: true,
        },
        targetProducts: {
            type: [String],
            default: [],
        },
        targetCategories: {
            type: [String],
            default: [],
        },
        image: {
            type: String,
            required: true,
        },
        bannerImage: {
            type: String,
            default: "",
        },
        videoUrl: {
            type: String,
            default: "",
        },
        link: {
            type: String,
            default: "",
        },
        ctaButtonText: {
            type: String,
            default: "Shop Now",
        },
        startDate: {
            type: Date,
        },
        endDate: {
            type: Date,
        },
        displayPriority: {
            type: Number,
            default: 1,
        },
        status: {
            type: String,
            enum: ["active", "inactive"],
            default: "active",
        },
        deviceTargeting: {
            type: String,
            default: "all",
        },
        userTargeting: {
            type: String,
            default: "all",
        },
        maxImpressions: {
            type: Number,
            default: 0,
        },
        maxClicks: {
            type: Number,
            default: 0,
        },
        highlightAd: {
            type: Boolean,
            default: false,
        },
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

module.exports = mongoose.model("StoreAd", storeAdSchema, "store_ads");
