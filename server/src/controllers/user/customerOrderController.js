const CustomerOrder = require("../../models/CustomerOrder");
const Checkout = require("../../models/Checkout");
const Payment = require("../../models/Payment");

exports.createOrder = async (req, res) => {
    try {
        const { customerId, checkoutId, paymentId } = req.body;

        if (!customerId || !checkoutId || !paymentId) {
            return res.status(400).json({
                success: false,
                message: "Missing required information: customerId, checkoutId, or paymentId"
            });
        }

        // Fetch Checkout and Payment details
        const [checkout, payment] = await Promise.all([
            Checkout.findById(checkoutId),
            Payment.findById(paymentId)
        ]);

        if (!checkout || !payment) {
            return res.status(404).json({
                success: false,
                message: "Checkout or Payment record not found"
            });
        }

        const orderId = `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

        const newOrder = new CustomerOrder({
            customerId,
            checkoutId,
            paymentId,
            orderId,
            items: checkout.items,
            shippingInfo: checkout.shippingInfo,
            paymentInfo: {
                method: payment.method,
                status: payment.status,
                transactionId: payment.transactionId
            },
            totals: {
                subtotal: checkout.subtotal,
                discount: checkout.discount,
                tax: checkout.tax,
                deliveryCost: checkout.deliveryCost,
                total: checkout.total
            }
        });

        const savedOrder = await newOrder.save();

        res.status(201).json({
            success: true,
            message: "Customer order created successfully",
            order: savedOrder
        });
    } catch (error) {
        console.error("Error in createOrder:", error);
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

exports.getOrderById = async (req, res) => {
    try {
        const { id } = req.params;
        const order = await CustomerOrder.findById(id);
        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }
        res.status(200).json({
            success: true,
            order
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

exports.getOrderByQueryId = async (req, res) => {
    try {
        const { orderId } = req.params;
        const order = await CustomerOrder.findOne({ orderId });
        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }
        res.status(200).json({
            success: true,
            order
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

exports.getOrdersByCustomer = async (req, res) => {
    try {
        const { customerId } = req.params;
        const orders = await CustomerOrder.find({ customerId }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            orders
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};
