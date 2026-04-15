const express = require("express");
const router = express.Router();
const {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct,
} = require("../../controllers/seller/ProductController");

const upload = require("../../middlewares/upload");

// Product Routes
router.post("/products", upload.fields([{ name: 'thumbnail', maxCount: 1 }, { name: 'images', maxCount: 10 }]), createProduct);
router.get("/products", getProducts);
router.get("/products/:id", getProductById);
router.put("/products/:id", upload.fields([{ name: 'thumbnail', maxCount: 1 }, { name: 'images', maxCount: 10 }]), updateProduct);
router.delete("/products/:id", deleteProduct);

// Event Routes
const { createEvent, getEvents, getEventById, updateEvent, deleteEvent } = require("../../controllers/seller/EventController");
router.post("/events", upload.single('image'), createEvent);
router.get("/events", getEvents);
router.get("/events/:id", getEventById);
router.put("/events/:id", upload.single('image'), updateEvent);
router.delete("/events/:id", deleteEvent);

// Offer Routes
const { createOffer, getOffers, getOfferById, updateOffer, deleteOffer } = require("../../controllers/seller/OfferController");
router.post("/offers", upload.fields([{ name: 'image', maxCount: 1 }, { name: 'banner', maxCount: 1 }]), createOffer);
router.get("/offers", getOffers);
router.get("/offers/:id", getOfferById);
router.put("/offers/:id", upload.fields([{ name: 'image', maxCount: 1 }, { name: 'banner', maxCount: 1 }]), updateOffer);
router.delete("/offers/:id", deleteOffer);

// Ad Routes
const { createAd, getAds, getAdById, updateAd, deleteAd } = require("../../controllers/seller/AdController");
router.post("/ads", upload.fields([{ name: 'image', maxCount: 1 }, { name: 'bannerImage', maxCount: 1 }]), createAd);
router.get("/ads", getAds);
router.get("/ads/:id", getAdById);
router.put("/ads/:id", upload.fields([{ name: 'image', maxCount: 1 }, { name: 'bannerImage', maxCount: 1 }]), updateAd);
router.delete("/ads/:id", deleteAd);

// Store Settings Routes
const { getSettings, updateSettings } = require("../../controllers/seller/SettingController");
router.get("/settings", getSettings);
router.post("/settings", updateSettings);

// Store Profile Routes
const { getProfile, updateProfile } = require("../../controllers/seller/ProfileController");
router.get("/profile", getProfile);
router.post("/profile", updateProfile);

// Store Customization Routes
const { getCustomized, updateCustomized, getAllCustomizedStores } = require("../../controllers/seller/CustomizedController");
router.get("/customized/all", getAllCustomizedStores);
router.get("/customized", getCustomized);
router.post("/customized", updateCustomized);

// Dashboard Stats
const { getSellerStats } = require("../../controllers/seller/DashboardController");
router.get("/stats", getSellerStats);

// Store Order Routes
const { getSellerOrders, getDeliveryBoys, assignDeliveryBoy } = require("../../controllers/seller/StoreOrderController");
router.get("/orders", getSellerOrders);
router.get("/delivery-boys", getDeliveryBoys);
router.post("/assign-delivery", assignDeliveryBoy);

module.exports = router;
