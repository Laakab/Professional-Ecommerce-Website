const mongoose = require("mongoose");

const checkoutSchema = new mongoose.Schema(
    {
        customerId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        items: [
            {
                productId: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "StoreProduct",
                    required: true,
                },
                name: String,
                price: Number,
                quantity: Number,
                image: String,
            }
        ],
        shippingInfo: {
            fullName: String,
            phone: String,
            email: String,
            country: String,
            state: String,
            city: String,
            address: String,
            zipCode: String,
            addressType: String,
        },
        paymentMethod: String,
        deliveryMethod: String,
        subtotal: Number,
        discount: Number,
        tax: Number,
        deliveryCost: Number,
        total: Number,
        status: {
            type: String,
            enum: ["pending", "processing", "shipped", "delivered", "cancelled"],
            default: "pending",
        }
    },
    {
        timestamps: true,
    }
);

const Checkout = mongoose.model("Checkout", checkoutSchema);
module.exports = Checkout;
