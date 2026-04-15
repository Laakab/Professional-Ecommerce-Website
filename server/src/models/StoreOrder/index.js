const mongoose = require("mongoose");

const storeOrderSchema = new mongoose.Schema(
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
        sellerId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        deliveryId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        productId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "StoreProduct",
            required: true,
        },
        status: {
            type: String,
            enum: ["assigned", "shipped", "out_for_delivery", "delivered", "cancelled"],
            default: "assigned",
        },
        assignedAt: {
            type: Date,
            default: Date.now,
        }
    },
    {
        timestamps: true,
    }
);

const StoreOrder = mongoose.model("StoreOrder", storeOrderSchema, "store_orders");
module.exports = StoreOrder;
