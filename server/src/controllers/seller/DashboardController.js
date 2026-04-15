const StoreProduct = require("../../models/StoreProduct");

// @desc    Get Seller Dashboard Stats
// @route   GET /api/seller/stats
const getSellerStats = async (req, res) => {
    try {
        const { sellerId, storeId } = req.query;
        let query = {};

        if (sellerId) query.sellerId = sellerId;
        if (storeId) query.storeId = storeId;

        const totalProducts = await StoreProduct.countDocuments(query);
        const activeProducts = await StoreProduct.countDocuments({ ...query, status: 'active' });
        const lowStockProducts = await StoreProduct.countDocuments({ ...query, stock: { $gt: 0, $lt: 10 } });
        const outOfStockProducts = await StoreProduct.countDocuments({ ...query, stock: 0 });

        res.json({
            totalProducts,
            activeProducts,
            lowStockProducts,
            outOfStockProducts,
            totalOrders: 1245, // Placeholder - requires Order model implementation
            pendingOrders: 42, // Placeholder
            completedOrders: 1203, // Placeholder
            deliveredItems: 845, // Placeholder
            inTransitItems: 89, // Placeholder
            totalVisitors: 12560, // Placeholder
            todayVisitors: 342 // Placeholder
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getSellerStats
};
