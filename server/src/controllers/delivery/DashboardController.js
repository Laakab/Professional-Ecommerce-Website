const CustomerOrder = require("../../models/CustomerOrder");
const SuccessOrder = require("../../models/SuccessOrder");

// @desc    Get Delivery Dashboard Stats
// @route   GET /api/delivery/stats
const getDeliveryStats = async (req, res) => {
    try {
        const { deliveryBoyId } = req.query;

        if (!deliveryBoyId) {
            return res.status(400).json({ message: "Delivery Boy ID is required" });
        }

        const stats = {
            assigned: await CustomerOrder.countDocuments({ deliveryBoyId, status: { $in: ["processed", "shipped", "out_for_delivery"] } }),
            delivered: await CustomerOrder.countDocuments({ deliveryBoyId, status: "delivered" }),
            highPriority: await CustomerOrder.countDocuments({ deliveryBoyId, status: "out_for_delivery" }),
            totalEarnings: 0
        };

        const ordersForEarnings = await CustomerOrder.find({ deliveryBoyId, status: "delivered" });
        stats.totalEarnings = ordersForEarnings.reduce((sum, order) => sum + (order.totals.deliveryCost || 0), 0);

        const recentDeliveries = await CustomerOrder.find({ deliveryBoyId })
            .sort({ updatedAt: -1 })
            .limit(5);

        res.json({
            ...stats,
            recentDeliveries
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getAssignedOrders = async (req, res) => {
    try {
        const { deliveryBoyId } = req.query;
        if (!deliveryBoyId) return res.status(400).json({ message: "Delivery Boy ID is required" });

        const orders = await CustomerOrder.find({
            deliveryBoyId: deliveryBoyId,
            status: { $in: ["processed", "shipped", "out_for_delivery"] }
        }).sort({ createdAt: -1 });

        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateOrderStatus = async (req, res) => {
    try {
        const { orderId } = req.params;
        const { status, deliveryBoyId } = req.body;

        const order = await CustomerOrder.findById(orderId);
        if (!order) return res.status(404).json({ message: "Order not found" });

        // Update basic status and deliveryBoyId if provided
        order.status = status;
        if (deliveryBoyId !== undefined) {
            order.deliveryBoyId = deliveryBoyId;
        }
        await order.save();

        if (status === 'delivered') {
            // Save to SuccessOrder collection
            const successOrderData = {
                orderId: order.orderId,
                originalOrderId: order._id,
                customerId: order.customerId,
                deliveryId: deliveryBoyId || order.deliveryBoyId,
                items: order.items,
                shippingInfo: order.shippingInfo,
                totals: order.totals,
                status: 'delivered'
            };

            if (!successOrderData.deliveryId) {
                return res.status(400).json({ message: "Delivery Boy ID is required to complete order" });
            }

            const successOrder = new SuccessOrder(successOrderData);
            await successOrder.save();
        }

        res.json({ message: "Order status updated", order });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


const getDeliveryHistory = async (req, res) => {
    try {
        const { deliveryBoyId } = req.query;
        if (!deliveryBoyId) return res.status(400).json({ message: "Delivery Boy ID is required" });

        const history = await CustomerOrder.find({
            deliveryBoyId,
            status: "delivered"
        }).sort({ updatedAt: -1 });

        res.json(history);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getDeliveryProfile = async (req, res) => {
    try {
        const { deliveryBoyId } = req.query;
        if (!deliveryBoyId) return res.status(400).json({ message: "Delivery Boy ID is required" });

        const User = require("../../models/User");
        const user = await User.findById(deliveryBoyId).select("-password -__v");

        if (!user) return res.status(404).json({ message: "User not found" });

        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getDeliveryStats,
    getAssignedOrders,
    updateOrderStatus,
    getDeliveryHistory,
    getDeliveryProfile
};

