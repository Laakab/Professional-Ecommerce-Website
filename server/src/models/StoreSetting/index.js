const mongoose = require("mongoose");

const storeSettingSchema = new mongoose.Schema(
    {
        themeMode: {
            type: String,
            default: 'light'
        },
        syncSystemTheme: {
            type: Boolean,
            default: false
        },
        accentColor: {
            type: String,
            default: 'blue'
        },
        fontSize: {
            type: String,
            default: 'medium'
        },
        sidebarCollapsed: {
            type: Boolean,
            default: false
        },
        sidebarDefault: {
            type: String,
            default: 'expanded'
        },
        layoutMode: {
            type: String,
            default: 'comfortable'
        },
        stickyHeader: {
            type: Boolean,
            default: true
        },
        enabledWidgets: {
            ordersSummary: { type: Boolean, default: true },
            salesAnalytics: { type: Boolean, default: true },
            stockOverview: { type: Boolean, default: true },
            customerActivity: { type: Boolean, default: true },
            revenueChart: { type: Boolean, default: true },
            topProducts: { type: Boolean, default: true }
        },
        notifications: {
            newOrders: { type: Boolean, default: true },
            lowStock: { type: Boolean, default: true },
            customerMessages: { type: Boolean, default: true },
            emailNotifications: { type: Boolean, default: true },
            systemAlerts: { type: Boolean, default: true },
            orderUpdates: { type: Boolean, default: true }
        },
        defaultOrderView: {
            type: String,
            default: 'all'
        },
        autoRefreshData: {
            type: Boolean,
            default: true
        },
        lowStockThreshold: {
            type: Number,
            default: 10
        },
        autoUpdateDelivery: {
            type: Boolean,
            default: true
        },
        animationsEnabled: {
            type: Boolean,
            default: true
        },
        reducedMotion: {
            type: Boolean,
            default: false
        },
        refreshInterval: {
            type: Number,
            default: 300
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

module.exports = mongoose.model("StoreSetting", storeSettingSchema, "store_setting");
