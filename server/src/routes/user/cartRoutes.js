const express = require('express');
const router = express.Router();
const cartController = require('../../controllers/user/cartController');

router.post('/add', cartController.addToCart);
router.get('/:customerId', cartController.getCartItems);
router.put('/:id', cartController.updateCartQuantity);
router.delete('/:id', cartController.removeFromCart);
router.delete('/clear/:customerId', cartController.clearCart);

module.exports = router;
