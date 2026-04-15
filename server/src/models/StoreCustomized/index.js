const mongoose = require("mongoose");

const storeCustomizedSchema = new mongoose.Schema(
    {
        storeName: { type: String, trim: true },
        tagline: { type: String, trim: true },
        logo: { type: String },
        banner: { type: String },
        primaryColor: { type: String, default: '#3b82f6' },
        secondaryColor: { type: String, default: '#8b5cf6' },
        fontFamily: { type: String, default: 'Inter' },
        layout: { type: String, default: 'grid' },

        showHomepageSections: {
            featured: { type: Boolean, default: true },
            bestSellers: { type: Boolean, default: true },
            newArrivals: { type: Boolean, default: true },
            categories: { type: Boolean, default: true },
            offers: { type: Boolean, default: true },
            events: { type: Boolean, default: true }
        },

        productCardStyle: { type: String, default: 'modern' },
        categoryDisplay: { type: String, default: 'grid' },
        featuredProducts: { type: [String], default: [] }, // Array of Product IDs or placeholders

        showBestSellerBadge: { type: Boolean, default: true },
        showOfferBadge: { type: Boolean, default: true },
        showEventVisibility: { type: Boolean, default: true },

        description: { type: String },

        socialMedia: {
            facebook: { type: String },
            instagram: { type: String },
            twitter: { type: String },
            youtube: { type: String }
        },

        contact: {
            email: { type: String },
            phone: { type: String },
            address: { type: String }
        },

        seo: {
            metaTitle: { type: String },
            metaDescription: { type: String }
        },

        isStoreOpen: { type: Boolean, default: true },
        storeSlug: { type: String, unique: true },
        version: { type: Number, default: 1 },

        sellerId: {
            type: mongoose.Schema.ObjectId,
            ref: 'User',
            required: true
        },
        storeId: {
            type: String,
            required: true
        },

        // Missing Fields Added
        showRatingBadge: { type: Boolean, default: true },
        showNewBadge: { type: Boolean, default: true },

        isVerified: { type: Boolean, default: false },
        rating: { type: Number, default: 0 },

        trustBadges: {
            securePayment: { type: Boolean, default: true },
            freeShipping: { type: Boolean, default: true },
            returns: { type: Boolean, default: true }
        },

        events: [
            {
                id: { type: String }, // or Number, mixed in frontend
                title: { type: String },
                icon: { type: String },
                color: { type: String },
                time: { type: String },
                tag: { type: String }
            }
        ],

        offers: [
            {
                id: { type: String }, // or Number
                title: { type: String },
                description: { type: String },
                code: { type: String },
                color: { type: String }
            }
        ],

        categories: [
            {
                id: { type: String },
                name: { type: String },
                icon: { type: String },
                count: { type: Number },
                color: { type: String }
            }
        ]
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("StoreCustomized", storeCustomizedSchema, "store_customized");
