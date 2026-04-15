const Payment = require("../../models/Payment");
const Checkout = require("../../models/Checkout");

exports.processPayment = async (req, res) => {
    try {
        const {
            customerId,
            checkoutId,
            method,
            amount,
            cardDetails,
            transactionId
        } = req.body;

        if (!customerId || !checkoutId || !method || !amount) {
            return res.status(400).json({
                success: false,
                message: "Missing required payment information"
            });
        }

        const newPayment = new Payment({
            customerId,
            checkoutId,
            method,
            amount,
            cardDetails: cardDetails ? {
                name: cardDetails.name,
                lastFour: cardDetails.number ? cardDetails.number.slice(-4) : ''
            } : undefined,
            transactionId: transactionId || `TXN-${Date.now()}`,
            status: method === 'cod' ? 'pending' : 'completed'
        });

        const savedPayment = await newPayment.save();

        // Update Checkout Status
        await Checkout.findByIdAndUpdate(checkoutId, { status: "processing" });

        res.status(201).json({
            success: true,
            message: "Payment processed successfully",
            payment: savedPayment
        });
    } catch (error) {
        console.error("Error in processPayment:", error);
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

exports.getPaymentByCheckoutId = async (req, res) => {
    try {
        const { checkoutId } = req.params;
        const payment = await Payment.findOne({ checkoutId });
        res.status(200).json({
            success: true,
            payment
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};
