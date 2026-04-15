const CustomerOrder = require("../../models/CustomerOrder");
const StoreOrder = require("../../models/StoreOrder");
const StoreProduct = require("../../models/StoreProduct");
const User = require("../../models/User");

// @desc    Get all orders that have products from this seller
const getSellerOrders = async (req, res) => {
    try {
        const { sellerId } = req.query;
        if (!sellerId) return res.status(400).json({ message: "Seller ID is required" });

        // 1. Find all products belonging to this seller
        const sellerProducts = await StoreProduct.find({ sellerId }).select("_id");
        const productIds = sellerProducts.map(p => p._id.toString());

        // 2. Find customer orders that contain any of these products
        const orders = await CustomerOrder.find({
            "items.productId": { $in: productIds }
        }).sort({ createdAt: -1 });

        // Filter items in each order to only show those belonging to the seller if needed,
        // but for management, showing the whole order is often preferred.
        // We'll return the orders and highlight seller's items.

        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get available delivery boys
const getDeliveryBoys = async (req, res) => {
    try {
        const deliveryBoys = await User.find({ role: "delivery" }).select("-password");
        res.json(deliveryBoys);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Assign delivery boy to order
const assignDeliveryBoy = async (req, res) => {
    try {
        const { orderId, deliveryId, sellerId } = req.body;

        if (!orderId || !deliveryId || !sellerId) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const customerOrder = await CustomerOrder.findById(orderId);
        if (!customerOrder) return res.status(404).json({ message: "Order not found" });

        // Update the main order status and deliveryBoyId
        customerOrder.deliveryBoyId = deliveryId;
        customerOrder.status = "out_for_delivery"; // or "shipped"
        await customerOrder.save();

        // Find items belonging to this seller in this order
        const sellerProducts = await StoreProduct.find({ sellerId }).select("_id");
        const sellerProductIds = sellerProducts.map(p => p._id.toString());

        const sellerItems = customerOrder.items.filter(item =>
            sellerProductIds.includes(item.productId.toString())
        );

        // Create entries in store_orders collection for each product as requested
        for (const item of sellerItems) {
            const storeOrder = new StoreOrder({
                orderId: customerOrder.orderId,
                originalOrderId: customerOrder._id,
                customerId: customerOrder.customerId,
                sellerId: sellerId,
                deliveryId: deliveryId,
                productId: item.productId,
                status: "assigned"
            });
            await storeOrder.save();
        }

        res.json({ message: "Order assigned successfully", order: customerOrder });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getSellerOrders,
    getDeliveryBoys,
    assignDeliveryBoy
};
