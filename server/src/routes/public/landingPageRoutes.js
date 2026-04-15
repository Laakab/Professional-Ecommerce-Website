const express = require("express");
const router = express.Router();
const {
    getLandingData,
    getEvents,
    getOffers,
    getAds,
    getBanners
} = require("../../controllers/public/LandingPageController");

router.get("/landing-data", getLandingData);
router.get("/events", getEvents);
router.get("/offers", getOffers);
router.get("/ads", getAds);
router.get("/banners", getBanners);

module.exports = router;
