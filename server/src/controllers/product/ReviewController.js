const ProductReview = require('../../models/ProductReview');
const Product = require('../../models/Product');

const submitReview = async (req, res) => {
    try {
        const { productId, customerId, storeId, rating, comment, emoji } = req.body;

        let images = [];
        if (req.files) {
            images = req.files.map(file => `/uploads/${file.filename}`);
        }

        const review = new ProductReview({
            productId,
            customerId,
            storeId,
            rating: Number(rating),
            comment,
            emoji,
            images
        });

        await review.save();

        res.status(201).json({
            success: true,
            message: 'Review submitted successfully',
            data: review
        });
    } catch (error) {
        console.error('Submit Review Error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to submit review',
            error: error.message
        });
    }
};

const getProductReviews = async (req, res) => {
    try {
        const { productId } = req.params;
        const reviews = await ProductReview.find({ productId })
            .populate('customerId', 'name profileImage')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: reviews
        });
    } catch (error) {
        console.error('Get Product Reviews Error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch reviews',
            error: error.message
        });
    }
};

const toggleLikeReview = async (req, res) => {
    try {
        const { reviewId } = req.params;
        const { customerId } = req.body;

        const review = await ProductReview.findById(reviewId);
        if (!review) {
            return res.status(404).json({ success: false, message: 'Review not found' });
        }

        const index = review.likes.indexOf(customerId);
        if (index === -1) {
            review.likes.push(customerId);
        } else {
            review.likes.splice(index, 1);
        }

        await review.save();

        res.status(200).json({
            success: true,
            message: index === -1 ? 'Liked review' : 'Unliked review',
            data: review
        });
    } catch (error) {
        console.error('Toggle Like Review Error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to toggle like',
            error: error.message
        });
    }
};

const getAllReviews = async (req, res) => {
    try {
        const reviews = await ProductReview.find()
            .populate('customerId', 'name email')
            .populate('productId', 'name images')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: reviews
        });
    } catch (error) {
        console.error('Get All Reviews Error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch all reviews',
            error: error.message
        });
    }
};

const getStoreReviews = async (req, res) => {
    try {
        const { storeId } = req.params;
        const reviews = await ProductReview.find({ storeId })
            .populate('customerId', 'name email profileImage')
            .populate('productId', 'name images')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: reviews
        });
    } catch (error) {
        console.error('Get Store Reviews Error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch store reviews',
            error: error.message
        });
    }
};

module.exports = {
    submitReview,
    getProductReviews,
    toggleLikeReview,
    getAllReviews,
    getStoreReviews
};
