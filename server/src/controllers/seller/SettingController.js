const StoreSetting = require("../../models/StoreSetting");

// @desc    Get store settings
// @route   GET /api/seller/settings
const getSettings = async (req, res) => {
    try {
        const { sellerId, storeId } = req.query;
        let query = {};

        if (sellerId) query.sellerId = sellerId;
        if (storeId) query.storeId = storeId;

        // Find one setting document for the store, or return defaults if none exists
        // Since we don't have a reliable single source of truth for "which store", we rely on the query params.
        const settings = await StoreSetting.findOne(query);

        if (settings) {
            res.json(settings);
        } else {
            // Return empty object or default settings handled by frontend
            res.json({});
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update store settings (or create if not exists)
// @route   POST /api/seller/settings
const updateSettings = async (req, res) => {
    try {
        const { sellerId, storeId } = req.body;

        if (!sellerId || !storeId) {
            return res.status(400).json({ message: "Seller ID and Store ID are required" });
        }

        // Upsert: update if exists, insert if not
        const settings = await StoreSetting.findOneAndUpdate(
            { sellerId, storeId },
            req.body,
            { new: true, upsert: true }
        );

        res.json(settings);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = {
    getSettings,
    updateSettings
};
