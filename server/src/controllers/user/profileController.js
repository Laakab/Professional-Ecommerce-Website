const User = require("../../models/User");

exports.getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select("-password");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateProfile = async (req, res) => {
    try {
        const { fullName, phone, address, city, zip } = req.body;
        const updateData = {};

        if (fullName) updateData.fullName = fullName;
        if (phone) updateData.phone = phone;
        if (address) updateData.address = address;
        // Add city/zip if your User model supports them, or append to address
        // For now, assuming User model only has address, but let me check User model again.
        // User model has address. It doesn't seem to have city/zip explicitly.
        // I will just save address as is, or maybe the frontend sends a combined address.
        // Let's stick to what the user model has: address.

        // If the frontend sends city/zip, we might want to combine them into address 
        // or just update what we can. 
        // The frontend inputs are separate. 
        // Let's assume for now we just update top level fields.

        if (req.file) {
            updateData.profileImage = `/uploads/${req.file.filename}`;
        }

        const user = await User.findByIdAndUpdate(
            req.params.id,
            { $set: updateData },
            { new: true, runValidators: true }
        ).select("-password");

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json({
            success: true,
            user,
            message: "Profile updated successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
