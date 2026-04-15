const StoreCustomized = require("../../models/StoreCustomized");

// @desc    Get store customization
// @route   GET /api/seller/customized
const getCustomized = async (req, res) => {
    try {
        const { sellerId, storeId } = req.query;
        let query = {};

        if (sellerId) query.sellerId = sellerId;
        if (storeId) query.storeId = storeId;

        const customized = await StoreCustomized.findOne(query);

        if (customized) {
            res.json(customized);
        } else {
            res.json({});
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all customized stores (for public stores page)
// @route   GET /api/seller/customized/all
const getAllCustomizedStores = async (req, res) => {
    try {
        const stores = await StoreCustomized.find({ isStoreOpen: true })
            .populate('sellerId', 'name email')
            .sort({ createdAt: -1 });

        res.json(stores);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update store customization
// @route   POST /api/seller/customized
const updateCustomized = async (req, res) => {
    try {
        const { sellerId, storeId } = req.body;

        if (!sellerId || !storeId) {
            return res.status(400).json({ message: "Seller ID and Store ID are required" });
        }

        const customized = await StoreCustomized.findOneAndUpdate(
            { sellerId, storeId },
            req.body,
            { new: true, upsert: true }
        );

        res.json(customized);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = {
    getCustomized,
    updateCustomized,
    getAllCustomizedStores
};
