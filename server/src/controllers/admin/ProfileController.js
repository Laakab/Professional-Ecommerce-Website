const AdminProfile = require("../../models/AdminProfile");

exports.getAdminProfile = async (req, res) => {
    try {
        const { adminId } = req.params;
        const profile = await AdminProfile.findOne({ adminId });
        if (!profile) {
            return res.status(404).json({ message: "Profile not found" });
        }
        res.status(200).json(profile);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateAdminProfile = async (req, res) => {
    try {
        const { adminId } = req.body;
        if (!adminId) {
            return res.status(400).json({ message: "adminId is required" });
        }

        let profile = await AdminProfile.findOne({ adminId });

        if (profile) {
            profile = await AdminProfile.findOneAndUpdate(
                { adminId },
                { $set: req.body },
                { new: true }
            );
            res.status(200).json({ message: "Profile updated successfully", profile });
        } else {
            profile = new AdminProfile(req.body);
            await profile.save();
            res.status(201).json({ message: "Profile created successfully", profile });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
