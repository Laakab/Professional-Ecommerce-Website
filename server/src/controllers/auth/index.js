const User = require("../../models/User");
const UserRequest = require("../../models/UserRequest");
const crypto = require("crypto");

const registerUser = async (req, res) => {
    // ... existing register code ...
    try {
        const {
            fullName,
            email,
            password,
            phone,
            address,
            role,
            shopName,
            shopAddress,
            businessType,
            taxNumber,
            vehicleType,
            licenseNumber,
            cnic,
            deliveryArea
        } = req.body;

        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: "User already exists" });
        }

        const requestExists = await UserRequest.findOne({ email });
        if (requestExists) {
            return res.status(400).json({ message: "Signup request already exists for this email" });
        }

        let userData = {
            fullName,
            email,
            password,
            phone,
            address,
            role: role || "customer"
        };

        if (userData.role === "seller" || userData.role === "delivery") {
            if (userData.role === "seller") {
                userData.shopName = shopName;
                userData.shopAddress = shopAddress;
                userData.businessType = businessType;
                userData.taxNumber = taxNumber;
                userData.storeId = "STORE-" + crypto.randomBytes(4).toString("hex").toUpperCase();
            } else if (userData.role === "delivery") {
                userData.vehicleType = vehicleType;
                userData.licenseNumber = licenseNumber;
                userData.cnic = cnic;
                userData.deliveryArea = deliveryArea;
            }

            const request = await UserRequest.create(userData);
            if (request) {
                return res.status(201).json({
                    message: "Signup request sent successfully! Please wait for admin approval.",
                    role: request.role
                });
            } else {
                return res.status(400).json({ message: "Failed to create signup request" });
            }
        }

        const user = await User.create(userData);

        if (user) {
            res.status(201).json({
                _id: user._id,
                fullName: user.fullName,
                email: user.email,
                role: user.role,
                storeId: user.storeId || null,
                message: "User registered successfully"
            });
        } else {
            res.status(400).json({ message: "Invalid user data" });
        }
    } catch (error) {
        console.error("Register Error:", error);
        res.status(500).json({ message: error.message });
    }
};

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user by email
        const user = await User.findOne({ email });

        if (user && (await user.comparePassword(password))) {
            // Generate Web Token
            const jwt = require("jsonwebtoken");
            const token = jwt.sign(
                { id: user._id, role: user.role },
                process.env.JWT_SECRET || 'secret',
                { expiresIn: "30d" }
            );

            res.json({
                _id: user._id,
                fullName: user.fullName,
                email: user.email,
                role: user.role,
                token: token,
                message: "Login successful"
            });
        } else {
            res.status(401).json({ message: "Invalid email or password" });
        }
    } catch (error) {
        console.error("Login Error:", error);
        res.status(500).json({ message: error.message });
    }
};

module.exports = { registerUser, loginUser };

