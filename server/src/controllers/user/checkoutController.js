const Checkout = require("../../models/Checkout");

exports.placeOrder = async (req, res) => {
    try {
        const {
            customerId,
            items,
            shippingInfo,
            paymentMethod,
            deliveryMethod,
            subtotal,
            discount,
            tax,
            deliveryCost,
            total
        } = req.body;

        if (!customerId || !items || items.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Customer ID and items are required"
            });
        }

        const newCheckout = new Checkout({
            customerId,
            items,
            shippingInfo,
            paymentMethod,
            deliveryMethod,
            subtotal,
            discount,
            tax,
            deliveryCost,
            total
        });

        const savedCheckout = await newCheckout.save();

        res.status(201).json({
            success: true,
            message: "Order placed successfully",
            checkout: savedCheckout
        });
    } catch (error) {
        console.error("Error in placeOrder:", error);
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

exports.getCustomerOrders = async (req, res) => {
    try {
        const { customerId } = req.params;
        const orders = await Checkout.find({ customerId }).sort({ createdAt: -1 });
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
exports.getCheckoutById = async (req, res) => {
    try {
        const { id } = req.params;
        const checkout = await Checkout.findById(id);
        if (!checkout) {
            return res.status(404).json({
                success: false,
                message: "Checkout not found"
            });
        }
        res.status(200).json({
            success: true,
            checkout
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};
