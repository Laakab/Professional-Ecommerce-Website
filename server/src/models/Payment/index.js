const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
    {
        customerId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        checkoutId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Checkout",
            required: true,
        },
        method: {
            type: String,
            enum: ["card", "paypal", "bank", "applepay", "cod"],
            required: true,
        },
        amount: {
            type: Number,
            required: true,
        },
        status: {
            type: String,
            enum: ["pending", "completed", "failed", "refunded"],
            default: "pending",
        },
        cardDetails: {
            name: String,
            lastFour: String,
        },
        transactionId: String,
    },
    {
        timestamps: true,
    }
);

const Payment = mongoose.model("Payment", paymentSchema);
module.exports = Payment;
