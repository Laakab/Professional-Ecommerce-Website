const express = require('express');
const router = express.Router();
const Feedback = require('../models/Feedback');

// Submit feedback
router.post('/submit', async (req, res) => {
    try {
        const { customerId, rating, category, message } = req.body;

        if (!customerId) {
            return res.status(400).json({
                success: false,
                message: 'Customer ID is required'
            });
        }

        const feedback = new Feedback({
            customerId,
            rating,
            category,
            message
        });

        await feedback.save();

        res.status(201).json({
            success: true,
            message: 'Feedback submitted successfully',
            data: feedback
        });
    } catch (error) {
        console.error('Error submitting feedback:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to submit feedback',
            error: error.message
        });
    }
});

// Get all feedback (Admin only)
router.get('/all', async (req, res) => {
    try {
        const feedback = await Feedback.find()
            .populate('customerId', 'name email')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: feedback
        });
    } catch (error) {
        console.error('Error fetching feedback:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch feedback',
            error: error.message
        });
    }
});

// Get feedback by customer ID
router.get('/customer/:customerId', async (req, res) => {
    try {
        const feedback = await Feedback.find({ customerId: req.params.customerId })
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: feedback
        });
    } catch (error) {
        console.error('Error fetching customer feedback:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch customer feedback',
            error: error.message
        });
    }
});

// Get feedback by ID
router.get('/:id', async (req, res) => {
    try {
        const feedback = await Feedback.findById(req.params.id)
            .populate('customerId', 'name email')
            .populate('reviewedBy', 'name email');

        if (!feedback) {
            return res.status(404).json({
                success: false,
                message: 'Feedback not found'
            });
        }

        res.status(200).json({
            success: true,
            data: feedback
        });
    } catch (error) {
        console.error('Error fetching feedback:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch feedback',
            error: error.message
        });
    }
});

// Update feedback status (Admin only)
router.put('/:id/review', async (req, res) => {
    try {
        const { status, adminNotes, reviewedBy } = req.body;

        const feedback = await Feedback.findByIdAndUpdate(
            req.params.id,
            {
                status,
                adminNotes,
                reviewedAt: new Date(),
                reviewedBy
            },
            { new: true }
        );

        if (!feedback) {
            return res.status(404).json({
                success: false,
                message: 'Feedback not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Feedback updated successfully',
            data: feedback
        });
    } catch (error) {
        console.error('Error updating feedback:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update feedback',
            error: error.message
        });
    }
});

// Delete feedback (Admin only)
router.delete('/:id', async (req, res) => {
    try {
        const feedback = await Feedback.findByIdAndDelete(req.params.id);

        if (!feedback) {
            return res.status(404).json({
                success: false,
                message: 'Feedback not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Feedback deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting feedback:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete feedback',
            error: error.message
        });
    }
});

// Get feedback statistics (Admin only)
router.get('/stats/overview', async (req, res) => {
    try {
        const totalFeedback = await Feedback.countDocuments();
        const averageRating = await Feedback.aggregate([
            { $group: { _id: null, avgRating: { $avg: '$rating' } } }
        ]);

        const categoryBreakdown = await Feedback.aggregate([
            { $group: { _id: '$category', count: { $sum: 1 } } }
        ]);

        const statusBreakdown = await Feedback.aggregate([
            { $group: { _id: '$status', count: { $sum: 1 } } }
        ]);

        res.status(200).json({
            success: true,
            data: {
                totalFeedback,
                averageRating: averageRating[0]?.avgRating || 0,
                categoryBreakdown,
                statusBreakdown
            }
        });
    } catch (error) {
        console.error('Error fetching feedback stats:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch feedback statistics',
            error: error.message
        });
    }
});

module.exports = router;
