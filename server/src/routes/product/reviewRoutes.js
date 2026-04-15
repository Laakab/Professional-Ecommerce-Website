const express = require('express');
const router = express.Router();
const {
    submitReview,
    getProductReviews,
    toggleLikeReview,
    getAllReviews,
    getStoreReviews
} = require('../../controllers/product/ReviewController');
const upload = require('../../middlewares/upload');

router.post('/submit', upload.array('images', 5), submitReview);
router.get('/product/:productId', getProductReviews);
router.post('/like/:reviewId', toggleLikeReview);
router.get('/all', getAllReviews);
router.get('/store/:storeId', getStoreReviews);

module.exports = router;
