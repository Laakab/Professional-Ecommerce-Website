const Ad = require("../../models/Ad");
const Banner = require("../../models/Banner");
const Carousel = require("../../models/Carousel");
const Event = require("../../models/Event");
const Offer = require("../../models/Offer");
const StoreAd = require("../../models/StoreAd");
const StoreEvent = require("../../models/StoreEvent");
const StoreOffer = require("../../models/StoreOffer");

// @desc    Get all data for landing page
const getLandingData = async (req, res) => {
    try {
        const [
            ads, banners, carousels, events, offers,
            storeAds, storeEvents, storeOffers
        ] = await Promise.all([
            Ad.find({ status: "active" }).sort({ displayPriority: -1 }),
            Banner.find({ status: "active" }).sort({ displayOrder: 1 }),
            Carousel.find({ status: "active" }).sort({ order: 1 }),
            Event.find({ status: "active" }).sort({ startDate: 1 }),
            Offer.find({ status: "active" }).sort({ createdAt: -1 }),
            StoreAd.find({ status: "active" }).sort({ createdAt: -1 }),
            StoreEvent.find({ status: "active" }).sort({ startDate: 1 }),
            StoreOffer.find({ status: "active" }).sort({ createdAt: -1 })
        ]);

        res.json({ ads, banners, carousels, events, offers, storeAds, storeEvents, storeOffers });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all active events
const getEvents = async (req, res) => {
    try {
        const [events, storeEvents] = await Promise.all([
            Event.find({ status: "active" }).sort({ startDate: 1 }),
            StoreEvent.find({ status: "active" }).sort({ startDate: 1 })
        ]);
        res.json([...events, ...storeEvents]);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all active offers
const getOffers = async (req, res) => {
    try {
        const [offers, storeOffers] = await Promise.all([
            Offer.find({ status: "active" }).sort({ createdAt: -1 }),
            StoreOffer.find({ status: "active" }).sort({ createdAt: -1 })
        ]);
        res.json([...offers, ...storeOffers]);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all active ads
const getAds = async (req, res) => {
    try {
        const [ads, storeAds] = await Promise.all([
            Ad.find({ status: "active" }).sort({ displayPriority: -1 }),
            StoreAd.find({ status: "active" }).sort({ createdAt: -1 })
        ]);
        res.json([...ads, ...storeAds]);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all active banners
const getBanners = async (req, res) => {
    try {
        const [banners, carousels] = await Promise.all([
            Banner.find({ status: "active" }).sort({ displayOrder: 1 }),
            Carousel.find({ status: "active" }).sort({ order: 1 })
        ]);
        res.json({ banners, carousels });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getLandingData,
    getEvents,
    getOffers,
    getAds,
    getBanners
};
