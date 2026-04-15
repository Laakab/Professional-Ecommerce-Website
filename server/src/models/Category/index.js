const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            unique: true,
        },
        description: {
            type: String,
            trim: true,
        },
        parentCategory: {
            type: String,
            trim: true,
            default: "",
        },
        image: {
            type: String,
            default: "",
        },
        banner: {
            type: String,
            default: "",
        },
        seoTitle: {
            type: String,
            trim: true,
        },
        seoKeywords: {
            type: [String],
            default: [],
        },
        seoDescription: {
            type: String,
            trim: true,
        },
        status: {
            type: String,
            enum: ["active", "inactive"],
            default: "active",
        },
        displayOrder: {
            type: Number,
            default: 1,
        },
        isFeatured: {
            type: Boolean,
            default: false,
        },
        slug: {
            type: String,
            required: true,
            unique: true,
        }
    },
    {
        timestamps: true,
    }
);

const Category = mongoose.model("Category", categorySchema);
module.exports = Category;
