const DeliveryProfile = require("../../models/DeliveryProfile");
const User = require("../../models/User");

// @desc    Get Delivery Profile
// @route   GET /api/delivery/profile-details
const getDeliveryProfile = async (req, res) => {
    try {
        const { deliveryBoyId } = req.query;
        if (!deliveryBoyId) return res.status(400).json({ message: "Delivery Boy ID is required" });

        let profile = await DeliveryProfile.findOne({ deliveryBoyId });

        // If no specific profile exists yet, fetch basic info from User model
        if (!profile) {
            const user = await User.findById(deliveryBoyId).select("-password");
            if (!user) return res.status(404).json({ message: "User not found" });

            // Return user data structured like profile
            return res.json({
                deliveryBoyId: user._id,
                fullName: user.fullName,
                email: user.email,
                phone: user.phone,
                address: user.address,
                profilePhoto: user.profileImage,
                vehicleType: user.vehicleType,
                drivingLicense: user.licenseNumber,
                cnic: user.cnic,
                deliveryZone: user.deliveryArea,
                role: 'Delivery Partner',
                isVerified: false // Default since profile not created
            });
        }

        res.json(profile);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update (or Create) Delivery Profile
// @route   POST /api/delivery/update-profile
const updateDeliveryProfile = async (req, res) => {
    try {
        const { deliveryBoyId, ...updateData } = req.body;

        if (!deliveryBoyId) {
            return res.status(400).json({ message: "Delivery Boy ID is required" });
        }

        // Handle file upload
        if (req.file) {
            // Store relative path or full URL depending on your setup
            // server static path is /uploads
            const protocol = req.protocol;
            const host = req.get('host');
            // Construct full URL so frontend can display it easily
            updateData.profilePhoto = `${protocol}://${host}/uploads/${req.file.filename}`;
        }

        let profile = await DeliveryProfile.findOne({ deliveryBoyId });

        if (profile) {
            // Update existing profile
            profile = await DeliveryProfile.findOneAndUpdate(
                { deliveryBoyId },
                { $set: updateData },
                { new: true }
            );
        } else {
            // Create new profile
            profile = await DeliveryProfile.create({
                deliveryBoyId,
                ...updateData
            });
        }

        res.json({ message: "Profile updated successfully", profile });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getDeliveryProfile,
    updateDeliveryProfile
};
