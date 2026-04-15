const StoreProfile = require("../../models/StoreProfile");

// @desc    Get store profile
// @route   GET /api/seller/profile
const getProfile = async (req, res) => {
    try {
        const { sellerId, storeId } = req.query;
        let query = {};

        if (sellerId) query.sellerId = sellerId;
        if (storeId) query.storeId = storeId;

        const profile = await StoreProfile.findOne(query);

        if (profile) {
            res.json(profile);
        } else {
            res.json({});
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update store profile
// @route   POST /api/seller/profile
const updateProfile = async (req, res) => {
    try {
        const { sellerId, storeId } = req.body;

        if (!sellerId || !storeId) {
            return res.status(400).json({ message: "Seller ID and Store ID are required" });
        }

        const profile = await StoreProfile.findOneAndUpdate(
            { sellerId, storeId },
            req.body,
            { new: true, upsert: true }
        );

        res.json(profile);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = {
    getProfile,
    updateProfile
};
