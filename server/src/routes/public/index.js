const express = require("express");
const router = express.Router();
const { registerUser, loginUser } = require("../../controllers/auth");
const landingPageRoutes = require("./landingPageRoutes");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.use("/", landingPageRoutes);

module.exports = router;
