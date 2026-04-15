const mongoose = require("mongoose");

const storeOfferSchema = new mongoose.Schema(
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
        discountPercentage: {
            type: Number,
            required: true,
        },
        startDate: {
            type: Date,
            required: true,
        },
        endDate: {
            type: Date,
            required: true,
        },
        applicableProducts: {
            type: [String],
            default: [],
        },
        applicableCategories: {
            type: [String],
            default: [],
        },
        minimumPurchase: {
            type: Number,
            default: 0,
        },
        maximumDiscount: {
            type: Number,
            default: 0,
        },
        image: {
            type: String,
            default: "",
        },
        banner: {
            type: String,
            default: "",
        },
        couponCode: {
            type: String,
            trim: true,
            unique: true,
        },
        status: {
            type: String,
            enum: ["active", "inactive", "expired"],
            default: "active",
        },
        displayOrder: {
            type: Number,
            default: 1,
        },
        maxUsageLimit: {
            type: Number,
            default: 0,
        },
        userRestrictions: {
            type: [String],
            default: [],
        },
        highlightHomepage: {
            type: Boolean,
            default: false,
        },
        seoTitle: {
            type: String,
            trim: true,
        },
        seoDescription: {
            type: String,
            trim: true,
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

module.exports = mongoose.model("StoreOffer", storeOfferSchema, "store_offer");
