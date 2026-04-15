const express = require('express');
const router = express.Router();
const checkoutController = require('../../controllers/user/checkoutController');

router.post('/place-order', checkoutController.placeOrder);
router.get('/:id', checkoutController.getCheckoutById);
router.get('/customer/:customerId', checkoutController.getCustomerOrders);

module.exports = router;
