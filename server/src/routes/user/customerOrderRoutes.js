const express = require('express');
const router = express.Router();
const customerOrderController = require('../../controllers/user/customerOrderController');

router.post('/create', customerOrderController.createOrder);
router.get('/:id', customerOrderController.getOrderById);
router.get('/order-id/:orderId', customerOrderController.getOrderByQueryId);
router.get('/customer/:customerId', customerOrderController.getOrdersByCustomer);

module.exports = router;
