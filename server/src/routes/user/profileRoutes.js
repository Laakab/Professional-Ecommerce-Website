const express = require('express');
const router = express.Router();
const profileController = require('../../controllers/user/profileController');
const upload = require('../../middlewares/upload');

router.get('/:id', profileController.getProfile);
router.put('/:id', upload.single('profileImage'), profileController.updateProfile);

module.exports = router;
