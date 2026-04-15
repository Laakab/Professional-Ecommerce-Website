const express = require('express');
const router = express.Router();
const paymentController = require('../../controllers/user/paymentController');

router.post('/process', paymentController.processPayment);
router.get('/checkout/:checkoutId', paymentController.getPaymentByCheckoutId);

module.exports = router;
