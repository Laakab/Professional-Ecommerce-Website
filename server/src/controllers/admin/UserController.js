const User = require("../../models/User");

exports.getAllUsers = async (req, res) => {
    try {
        // Exclude role 'admin'
        const users = await User.find({ role: { $ne: 'admin' } }).sort({ createdAt: -1 });
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findByIdAndDelete(id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ message: "User deleted permanently" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.warnUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { message } = req.body;

        const user = await User.findByIdAndUpdate(
            id,
            {
                status: 'warned',
                warningMessage: message || "You have received a warning from the administrator."
            },
            { new: true }
        );

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({ message: "Warning sent to user", user });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
