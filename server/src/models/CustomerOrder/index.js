const mongoose = require("mongoose");

const customerOrderSchema = new mongoose.Schema(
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
        deliveryBoyId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null,
        },
        paymentId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Payment",
            required: true,
        },
        orderId: {
            type: String,
            unique: true,
            required: true,
        },
        items: [
            {
                productId: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "StoreProduct",
                },
                name: String,
                price: Number,
                quantity: Number,
                image: String,
            }
        ],
        shippingInfo: Object,
        paymentInfo: Object,
        totals: {
            subtotal: Number,
            discount: Number,
            tax: Number,
            deliveryCost: Number,
            total: Number,
        },
        status: {
            type: String,
            enum: ["pending", "processed", "shipped", "out_for_delivery", "delivered", "cancelled"],
            default: "processed",
        },
        orderDate: {
            type: Date,
            default: Date.now,
        }
    },
    {
        timestamps: true,
    }
);

const CustomerOrder = mongoose.model("CustomerOrder", customerOrderSchema);
module.exports = CustomerOrder;
