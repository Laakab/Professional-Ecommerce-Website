const Category = require("../../models/Category");
const Event = require("../../models/Event");
const Offer = require("../../models/Offer");
const Ad = require("../../models/Ad");
const Banner = require("../../models/Banner");
const Carousel = require("../../models/Carousel");
const User = require("../../models/User/index"); // Assuming User model path
const Product = require("../../models/Product");

// @desc    Get Admin Dashboard Stats
// @route   GET /api/admin/stats
const getDashboardStats = async (req, res) => {
    try {
        const totalCategories = await Category.countDocuments();
        const totalEvents = await Event.countDocuments();
        const totalOffers = await Offer.countDocuments();
        const totalAds = await Ad.countDocuments();
        const totalBanners = await Banner.countDocuments();
        const totalCarousels = await Carousel.countDocuments();
        const totalProducts = await Product.countDocuments();

        // Assuming roles in User model
        const totalCustomers = await User.countDocuments({ role: 'customer' });
        const totalSellers = await User.countDocuments({ role: 'seller' });
        const totalDeliveries = await User.countDocuments({ role: 'delivery' });

        // Fetch recent records
        const recentCustomers = await User.find({ role: 'customer' }).sort({ createdAt: -1 }).limit(5);
        const recentSellers = await User.find({ role: 'seller' }).sort({ createdAt: -1 }).limit(5);
        const recentDeliveries = await User.find({ role: 'delivery' }).sort({ createdAt: -1 }).limit(5);

        res.json({
            categories: totalCategories,
            events: totalEvents,
            offers: totalOffers,
            ads: totalAds,
            banners: totalBanners,
            carousels: totalCarousels,
            products: totalProducts,
            customers: totalCustomers,
            sellers: totalSellers,
            deliveries: totalDeliveries,
            recentCustomers,
            recentSellers,
            recentDeliveries,
            revenue: 89456, // Placeholder
            orders: 1234 // Placeholder
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getDashboardStats
};
