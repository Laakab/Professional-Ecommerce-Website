const mongoose = require("mongoose");

const adSchema = new mongoose.Schema(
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
            type: String,
            required: false,
        },
        storeId: {
            type: String,
            required: false,
        }
    },
    {
        timestamps: true,
    }
);

const Ad = mongoose.model("Ad", adSchema);
module.exports = Ad;
