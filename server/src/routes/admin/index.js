const express = require("express");
const router = express.Router();
const { createCategory, getCategories, getCategoryById, updateCategory, deleteCategory } = require("../../controllers/admin/CategoryController");
const { createEvent, getEvents, getEventById, updateEvent, deleteEvent } = require("../../controllers/admin/EventController");
const { createOffer, getOffers, getOfferById, updateOffer, deleteOffer } = require("../../controllers/admin/OfferController");
const { createAd, getAds, getAdById, updateAd, deleteAd } = require("../../controllers/admin/AdController");
const { createBanner, getBanners, getBannerById, updateBanner, deleteBanner } = require("../../controllers/admin/BannerController");
const { createCarousel, getCarousels, getCarouselById, updateCarousel, deleteCarousel } = require("../../controllers/admin/CarouselController");
const { getAdminProfile, updateAdminProfile } = require("../../controllers/admin/ProfileController");
const { getRequests, acceptRequest, rejectRequest } = require("../../controllers/admin/RequestController");
const { getAllUsers, deleteUser, warnUser } = require("../../controllers/admin/UserController");

// Category Routes
router.post("/categories", createCategory);
router.get("/categories", getCategories);
router.get("/categories/:id", getCategoryById);
router.put("/categories/:id", updateCategory);
router.delete("/categories/:id", deleteCategory);

// Event Routes
router.post("/events", createEvent);
router.get("/events", getEvents);
router.get("/events/:id", getEventById);
router.put("/events/:id", updateEvent);
router.delete("/events/:id", deleteEvent);

// Offer Routes
router.post("/offers", createOffer);
router.get("/offers", getOffers);
router.get("/offers/:id", getOfferById);
router.put("/offers/:id", updateOffer);
router.delete("/offers/:id", deleteOffer);

// Ad Routes
router.post("/ads", createAd);
router.get("/ads", getAds);
router.get("/ads/:id", getAdById);
router.put("/ads/:id", updateAd);
router.delete("/ads/:id", deleteAd);

// Banner Routes
router.post("/banners", createBanner);
router.get("/banners", getBanners);
router.get("/banners/:id", getBannerById);
router.put("/banners/:id", updateBanner);
router.delete("/banners/:id", deleteBanner);

// Carousel Routes
router.post("/carousels", createCarousel);
router.get("/carousels", getCarousels);
router.get("/carousels/:id", getCarouselById);
router.put("/carousels/:id", updateCarousel);
router.delete("/carousels/:id", deleteCarousel);

// Profile Routes
router.get("/profile/:adminId", getAdminProfile);
router.post("/profile", updateAdminProfile);

// Dashboard Stats
const { getDashboardStats } = require("../../controllers/admin/DashboardController");
router.get("/stats", getDashboardStats);

// User Request Routes
router.get("/user-requests", getRequests);
router.post("/user-requests/accept/:requestId", acceptRequest);
router.post("/user-requests/reject/:requestId", rejectRequest);

// User Management Routes
router.get("/users", getAllUsers);
router.delete("/users/:id", deleteUser);
router.post("/users/warn/:id", warnUser);

module.exports = router;
