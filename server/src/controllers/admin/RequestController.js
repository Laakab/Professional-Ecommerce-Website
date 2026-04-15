const User = require("../../models/User");
const UserRequest = require("../../models/UserRequest");

exports.getRequests = async (req, res) => {
    try {
        const { role } = req.query;
        let query = { status: "pending" };
        if (role) query.role = role;

        const requests = await UserRequest.find(query).sort({ createdAt: -1 });
        res.status(200).json(requests);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.acceptRequest = async (req, res) => {
    try {
        const { requestId } = req.params;
        const request = await UserRequest.findById(requestId);

        if (!request) {
            return res.status(404).json({ message: "Request not found" });
        }

        // Create user from request data
        const userData = {
            fullName: request.fullName,
            email: request.email,
            password: request.password,
            phone: request.phone,
            address: request.address,
            role: request.role,
            shopName: request.shopName,
            shopAddress: request.shopAddress,
            businessType: request.businessType,
            taxNumber: request.taxNumber,
            storeId: request.storeId,
            vehicleType: request.vehicleType,
            licenseNumber: request.licenseNumber,
            cnic: request.cnic,
            deliveryArea: request.deliveryArea
        };

        const user = new User(userData);
        await user.save();

        // Remove request
        await UserRequest.findByIdAndDelete(requestId);

        res.status(200).json({ message: "Request accepted and user created successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.rejectRequest = async (req, res) => {
    try {
        const { requestId } = req.params;
        const request = await UserRequest.findById(requestId);

        if (!request) {
            return res.status(404).json({ message: "Request not found" });
        }

        // Simply remove the request
        await UserRequest.findByIdAndDelete(requestId);

        res.status(200).json({ message: "Request rejected and removed" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
