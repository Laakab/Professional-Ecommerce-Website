const mongoose = require("mongoose");

const bannerSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },
        subtitle: {
            type: String,
            trim: true,
        },
        description: {
            type: String,
            trim: true,
        },
        image: {
            type: String,
            required: true,
        },
        mobileImage: {
            type: String,
            default: "",
        },
        type: {
            type: String, // hero, promo, category, offer
            default: "hero",
        },
        displayPage: {
            type: String, // homepage, category, etc.
            default: "homepage",
        },
        link: {
            type: String,
            default: "",
        },
        ctaButtonText: {
            type: String,
            default: "Shop Now",
        },
        textAlignment: {
            type: String,
            default: "center",
        },
        backgroundColor: {
            type: String,
            default: "#ffffff",
        },
        textColor: {
            type: String,
            default: "#000000",
        },
        startDate: {
            type: Date,
        },
        endDate: {
            type: Date,
        },
        displayOrder: {
            type: Number,
            default: 1,
        },
        status: {
            type: String,
            enum: ["active", "inactive", "draft"],
            default: "active",
        },
        openNewTab: {
            type: Boolean,
            default: false,
        },
        deviceVisibility: {
            type: String,
            default: "all",
        },
        language: {
            type: String,
            default: "en",
        },
        highlightBanner: {
            type: Boolean,
            default: false,
        }
    },
    {
        timestamps: true,
    }
);

const Banner = mongoose.model("Banner", bannerSchema);
module.exports = Banner;
