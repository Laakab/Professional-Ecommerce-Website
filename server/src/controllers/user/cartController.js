const AddToCart = require('../../models/AddToCart');
const StoreProduct = require('../../models/StoreProduct');

// Add item to cart
exports.addToCart = async (req, res) => {
    try {
        const { customerId, productId, quantity } = req.body;

        if (!customerId || !productId) {
            return res.status(400).json({ message: "Customer ID and Product ID are required" });
        }

        // Check if item already exists in cart for this user
        let cartItem = await AddToCart.findOne({ customerId, productId });

        if (cartItem) {
            cartItem.quantity += (quantity || 1);
            await cartItem.save();
        } else {
            cartItem = await AddToCart.create({
                customerId,
                productId,
                quantity: quantity || 1
            });
        }

        res.status(201).json({
            success: true,
            message: "Product added to cart",
            cartItem
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get all cart items for a customer
exports.getCartItems = async (req, res) => {
    try {
        const { customerId } = req.params;

        if (!customerId) {
            return res.status(400).json({ message: "Customer ID is required" });
        }

        const cartItems = await AddToCart.find({ customerId }).populate('productId');

        res.status(200).json({
            success: true,
            cartItems
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Remove item from cart
exports.removeFromCart = async (req, res) => {
    try {
        const { id } = req.params;
        await AddToCart.findByIdAndDelete(id);

        res.status(200).json({
            success: true,
            message: "Item removed from cart"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update cart item quantity
exports.updateCartQuantity = async (req, res) => {
    try {
        const { id } = req.params;
        const { quantity } = req.body;

        const cartItem = await AddToCart.findById(id);
        if (!cartItem) {
            return res.status(404).json({ message: "Cart item not found" });
        }

        cartItem.quantity = quantity;
        await cartItem.save();

        res.status(200).json({
            success: true,
            message: "Quantity updated",
            cartItem
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Clear cart
exports.clearCart = async (req, res) => {
    try {
        const { customerId } = req.params;
        await AddToCart.deleteMany({ customerId });

        res.status(200).json({
            success: true,
            message: "Cart cleared"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
