const express = require('express');
const router = express.Router();
const controller = require('../controllers/sellerAdminMessageController');

const upload = require('../middlewares/upload');

// All routes are protected by role check in index.js usually, 
// but here we define the endpoints

router.post('/send', upload.single('attachment'), controller.sendMessage);
router.get('/messages/:sellerId/:adminId', controller.getMessages);
router.put('/update/:messageId', controller.updateMessage);
router.delete('/delete/:messageId', controller.deleteMessage);
router.get('/admin/chat-list', controller.getChatListForAdmin);
router.get('/get-admin', controller.getPlatformAdmin);
router.put('/mark-read', controller.markAsRead);

module.exports = router;
