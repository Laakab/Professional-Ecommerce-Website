const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: true,
            trim: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true,
        },
        password: {
            type: String,
            required: true,
        },
        phone: {
            type: String,
            required: true,
        },
        address: {
            type: String,
            required: true,
        },
        profileImage: {
            type: String,
            default: "",
        },
        role: {
            type: String,
            enum: ["customer", "seller", "delivery", "admin"],
            default: "customer",
        },

        // Seller Specific Fields
        shopName: {
            type: String,
            required: function () { return this.role === 'seller'; }
        },
        shopAddress: {
            type: String,
            required: function () { return this.role === 'seller'; }
        },
        businessType: {
            type: String,
            required: function () { return this.role === 'seller'; }
        },
        taxNumber: {
            type: String,
            required: function () { return this.role === 'seller'; }
        },
        storeId: {
            type: String,
            unique: true,
            sparse: true, // Only if it exists
        },

        // Delivery Specific Fields
        vehicleType: {
            type: String,
            required: function () { return this.role === 'delivery'; }
        },
        licenseNumber: {
            type: String,
            required: function () { return this.role === 'delivery'; }
        },
        cnic: {
            type: String,
            required: function () { return this.role === 'delivery'; }
        },
        deliveryArea: {
            type: String,
            required: function () { return this.role === 'delivery'; }
        },
        status: {
            type: String,
            enum: ["active", "warned", "blocked"],
            default: "active",
        },
        warningMessage: {
            type: String,
            default: "",
        },
    },
    {
        timestamps: true,
    }
);

// Combined pre-save hook for storeId generation and password hashing
userSchema.pre("save", async function () {
    // Auto-generate storeId for sellers
    if (this.role === 'seller' && !this.storeId) {
        this.storeId = `store-${this._id}`;
    }

    // Hash password if modified
    if (this.isModified("password")) {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
    }
});


// Method to check password
userSchema.methods.comparePassword = async function (candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model("User", userSchema);
module.exports = User;
