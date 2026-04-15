const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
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
        startDate: {
            type: Date,
            required: true,
        },
        endDate: {
            type: Date,
            required: true,
        },
        location: {
            type: String,
            trim: true,
        },
        organizer: {
            type: String,
            trim: true,
        },
        contact: {
            type: String,
            trim: true,
        },
        image: {
            type: String,
            default: "",
        },
        videoUrl: {
            type: String,
            default: "",
        },
        ticketPrice: {
            type: Number,
            default: 0,
        },
        discount: {
            type: Number,
            default: 0,
        },
        status: {
            type: String,
            enum: ["active", "inactive", "upcoming", "ongoing", "completed", "cancelled"],
            default: "active",
        },
        isFeatured: {
            type: Boolean,
            default: false,
        },
        tags: {
            type: [String],
            default: [],
        }
    },
    {
        timestamps: true,
    }
);

const Event = mongoose.model("Event", eventSchema);
module.exports = Event;
