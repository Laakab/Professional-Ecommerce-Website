const express = require('express');
const router = express.Router();
const customerMessageController = require('../../controllers/user/customerMessageController');
const upload = require('../../middlewares/upload'); // Assuming this exists based on profileRoutes

// Send message (supports image upload)
router.post('/send', upload.array('images', 5), customerMessageController.sendMessage);

// Get conversation for a specific customer and store
router.get('/conversation/:storeId/:customerId', customerMessageController.getConversation);

// Get all conversations for a seller (store)
router.get('/seller/conversations/:storeId', customerMessageController.getSellerConversations);

// Delete message
router.delete('/:messageId', customerMessageController.deleteMessage);

// Update message
router.put('/:messageId', customerMessageController.updateMessage);

module.exports = router;
