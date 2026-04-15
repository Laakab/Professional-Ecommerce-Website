const mongoose = require("mongoose");

const successOrderSchema = new mongoose.Schema(
    {
        orderId: {
            type: String,
            required: true,
        },
        originalOrderId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "CustomerOrder",
            required: true,
        },
        customerId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        deliveryId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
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
        totals: {
            subtotal: Number,
            discount: Number,
            tax: Number,
            deliveryCost: Number,
            total: Number,
        },
        deliveryDate: {
            type: Date,
            default: Date.now,
        },
        status: {
            type: String,
            default: "delivered",
        }
    },
    {
        timestamps: true,
    }
);

const SuccessOrder = mongoose.model("SuccessOrder", successOrderSchema, "success_orders");
module.exports = SuccessOrder;
