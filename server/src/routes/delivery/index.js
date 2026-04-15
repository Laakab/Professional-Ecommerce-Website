const express = require("express");
const router = express.Router();
const { getDeliveryStats, getAssignedOrders, updateOrderStatus, getDeliveryHistory } = require("../../controllers/delivery/DashboardController");
const { getDeliveryProfile, updateDeliveryProfile } = require("../../controllers/delivery/ProfileController");
const upload = require("../../middlewares/upload");

router.get("/stats", getDeliveryStats);
router.get("/assigned", getAssignedOrders);
router.put("/update-status/:orderId", updateOrderStatus);
router.get("/history", getDeliveryHistory);
router.get("/profile", getDeliveryProfile);
router.post("/update-profile", upload.single('profilePhoto'), updateDeliveryProfile);

module.exports = router;
