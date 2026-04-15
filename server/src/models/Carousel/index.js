const mongoose = require("mongoose");

const carouselSchema = new mongoose.Schema(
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
        ctaButtonText: {
            type: String,
            default: "Shop Now",
        },
        link: {
            type: String,
            default: "",
        },
        displayPosition: {
            type: String,
            default: "homepage",
        },
        order: {
            type: Number,
            default: 1,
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
        status: {
            type: String,
            enum: ["active", "inactive"],
            default: "active",
        },
        openNewTab: {
            type: Boolean,
            default: false,
        }
    },
    {
        timestamps: true,
    }
);

const Carousel = mongoose.model("Carousel", carouselSchema);
module.exports = Carousel;
