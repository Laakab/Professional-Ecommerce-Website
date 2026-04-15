import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Store,
    User,
    Mail,
    Phone,
    Shield,
    CheckCircle,
    MapPin,
    Calendar,
    Package,
    TrendingUp,
    DollarSign,
    Building,
    FileText,
    CreditCard,
    Clock,
    Bell,
    Settings,
    Eye,
    EyeOff,
    Star,
    Users,
    Truck,
    Award,
    AlertCircle,
    ChevronRight
} from 'lucide-react';
import {
    FaStore,
    FaUserCheck,
    FaUserShield,
    FaChartLine,
    FaMoneyCheckAlt,
    FaClipboardCheck
} from 'react-icons/fa';

const SellerProfile = ({ sellerData: initialSellerData = {} }) => {
    // Merge initial props with default values to ensure all fields exist
    const defaultData = {
        fullName: "Muhammad Ali",
        role: "Store Owner",
        profilePhoto: "https://picsum.photos/seed/seller/200/200",
        isVerified: true,
        accountStatus: "active",
        email: "m.ali@techhaven.com",
        phone: "+92 300 1234567",
        cnic: "12345-6789012-3",
        gender: "Male",
        dateOfBirth: "January 15, 1988",
        storeName: "Tech Haven",
        storeLogo: "https://picsum.photos/seed/store/150/150",
        storeCategory: "Electronics & Gadgets",
        storeDescription: "Premium electronics store specializing in smartphones, laptops, and smart home devices with 5 years of customer trust.",
        storeCreated: "March 15, 2019",
        businessRegNumber: "REG-2021-5678",
        country: "Pakistan",
        city: "Lahore",
        storeAddress: "123 Main Street, Gulberg, Lahore",
        operationalZones: ["Lahore", "Islamabad", "Karachi", "Rawalpindi"],
        totalProducts: 245,
        activeProducts: 187,
        totalOrders: 1567,
        completedOrders: 1489,
        pendingOrders: 78,
        storeRating: 4.7,
        bankName: "National Bank",
        accountHolderName: "Muhammad Ali",
        accountNumber: "1234-5678-9012-3456",
        payoutCycle: "Weekly",
        totalEarnings: 1254500,
        sellerId: "SELL-2022-0345",
        username: "muhammad_ali_store",
        accountCreated: "March 10, 2019",
        lastLogin: "2 hours ago",
        twoFactorEnabled: true,
        identityVerified: true,
        businessVerified: true,
        complianceStatus: "compliant",
        trustScore: 92,
        orderNotifications: true,
        emailAlerts: true,
        systemMessages: true
    };

    const [sellerData, setSellerData] = useState({ ...defaultData, ...initialSellerData });
    const [showSensitiveInfo, setShowSensitiveInfo] = useState(false);
    const [loading, setLoading] = useState(true);

    React.useEffect(() => {
        const fetchProfile = async () => {
            try {
                const userStr = localStorage.getItem('user');
                let sellerId = null;
                let storeId = null;
                if (userStr) {
                    const user = JSON.parse(userStr);
                    sellerId = user._id || user.id;
                    storeId = user.storeId || `store-${sellerId}`;
                }

                if (!sellerId) return;

                const response = await fetch(`/api/seller/profile?sellerId=${sellerId}&storeId=${storeId}`);
                if (response.ok) {
                    const data = await response.json();
                    if (data && Object.keys(data).length > 0) {
                        setSellerData(prev => ({ ...prev, ...data }));
                    }
                }
            } catch (error) {
                console.error("Failed to fetch profile:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    const {
        fullName,
        role,
        profilePhoto,
        isVerified,
        accountStatus,
        email,
        phone,
        cnic,
        gender,
        dateOfBirth,
        storeName,
        storeLogo,
        storeCategory,
        storeDescription,
        storeCreated,
        businessRegNumber,
        country,
        city,
        storeAddress,
        operationalZones,
        totalProducts,
        activeProducts,
        totalOrders,
        completedOrders,
        pendingOrders,
        storeRating,
        bankName,
        accountHolderName,
        accountNumber,
        payoutCycle,
        totalEarnings,
        sellerId,
        username,
        accountCreated,
        lastLogin,
        twoFactorEnabled,
        identityVerified,
        businessVerified,
        complianceStatus,
        trustScore,
        orderNotifications,
        emailAlerts,
        systemMessages
    } = sellerData;

    const maskCnic = (cnic) => {
        if (!showSensitiveInfo) {
            return cnic.replace(/\d(?=\d{4})/g, '*');
        }
        return cnic;
    };

    const maskAccountNumber = (accountNumber) => {
        if (!showSensitiveInfo) {
            const parts = accountNumber.split('-');
            return `${parts[0]}-****-****-${parts[3]}`;
        }
        return accountNumber;
    };

    const maskBusinessReg = (regNumber) => {
        if (!showSensitiveInfo) {
            return `REG-****-${regNumber.slice(-4)}`;
        }
        return regNumber;
    };

    const statusBadges = [
        {
            icon: accountStatus === "active" ? CheckCircle : AlertCircle,
            label: "Account Status",
            value: accountStatus === "active" ? "Active" : "Suspended",
            color: accountStatus === "active" ? "text-green-600" : "text-red-600",
            bgColor: accountStatus === "active" ? "bg-green-100" : "bg-red-100"
        },
        {
            icon: Shield,
            label: "Verification",
            value: isVerified ? "Verified" : "Pending",
            color: isVerified ? "text-blue-600" : "text-yellow-600",
            bgColor: isVerified ? "bg-blue-100" : "bg-yellow-100"
        },
        {
            icon: Star,
            label: "Trust Score",
            value: `${trustScore}%`,
            color: trustScore > 80 ? "text-green-600" : trustScore > 60 ? "text-yellow-600" : "text-red-600",
            bgColor: trustScore > 80 ? "bg-green-100" : trustScore > 60 ? "bg-yellow-100" : "bg-red-100"
        }
    ];

    const storeStats = [
        { icon: Package, label: "Total Products", value: totalProducts, color: "bg-blue-500" },
        { icon: Package, label: "Active Products", value: activeProducts, color: "bg-green-500" },
        { icon: TrendingUp, label: "Total Orders", value: totalOrders, color: "bg-purple-500" },
        { icon: CheckCircle, label: "Completed Orders", value: completedOrders, color: "bg-emerald-500" },
        { icon: Clock, label: "Pending Orders", value: pendingOrders, color: "bg-amber-500" },
        { icon: Star, label: "Store Rating", value: storeRating, suffix: "/5", color: "bg-yellow-500" }
    ];

    const verificationStatus = [
        {
            icon: FaUserCheck,
            label: "Identity Verification",
            status: identityVerified ? "Verified" : "Pending",
            verified: identityVerified
        },
        {
            icon: FaClipboardCheck,
            label: "Business Verification",
            status: businessVerified ? "Verified" : "Pending",
            verified: businessVerified
        },
        {
            icon: Shield,
            label: "Store Compliance",
            status: complianceStatus === "compliant" ? "Compliant" : "Review Needed",
            verified: complianceStatus === "compliant"
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1
        }
    };

    const renderStars = (rating) => {
        return Array(5).fill(0).map((_, index) => (
            <Star
                key={index}
                className={`w-5 h-5 ${index < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
            />
        ));
    };

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="min-h-screen bg-gray-50 p-4 md:p-6"
        >
            <div className="max-w-7xl mx-auto">
                {/* Seller Header */}
                <motion.section variants={itemVariants} className="mb-8">
                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl overflow-hidden shadow-lg">
                        <div className="p-6 md:p-8">
                            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                                <div className="flex items-start gap-4 md:gap-6">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ type: 'spring', stiffness: 200 }}
                                        className="relative"
                                    >
                                        <div className="w-24 h-24 md:w-28 md:h-28 rounded-full border-4 border-white/20 bg-white/10 backdrop-blur-sm overflow-hidden">
                                            <img
                                                src={profilePhoto}
                                                alt={fullName}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    </motion.div>

                                    <div className="text-white">
                                        <h1 className="text-2xl md:text-3xl font-bold mb-2">{fullName}</h1>
                                        <div className="flex flex-wrap items-center gap-2 mb-4">
                                            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                                                {role}
                                            </span>
                                            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm flex items-center gap-1">
                                                <Store className="w-4 h-4" />
                                                {storeName}
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-2 mb-1">
                                            {renderStars(storeRating)}
                                            <span className="font-semibold">{storeRating}/5</span>
                                            <span className="text-white/70">({completedOrders} orders)</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex-1" />

                                <div className="flex flex-wrap gap-3">
                                    {statusBadges.map((badge, index) => (
                                        <div
                                            key={index}
                                            className={`${badge.bgColor} ${badge.color} px-4 py-2 rounded-lg flex items-center gap-2`}
                                        >
                                            <badge.icon className="w-4 h-4" />
                                            <span className="font-medium">{badge.label}:</span>
                                            <span className="font-bold">{badge.value}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.section>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Personal Information */}
                        <motion.section variants={itemVariants} className="bg-white rounded-xl shadow-sm p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-bold text-gray-900">Personal Information</h2>
                                <button
                                    onClick={() => setShowSensitiveInfo(!showSensitiveInfo)}
                                    className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800"
                                >
                                    {showSensitiveInfo ? (
                                        <>
                                            <EyeOff className="w-4 h-4" />
                                            Hide Sensitive Info
                                        </>
                                    ) : (
                                        <>
                                            <Eye className="w-4 h-4" />
                                            Show Sensitive Info
                                        </>
                                    )}
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                            <User className="w-5 h-5 text-blue-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">Full Name</p>
                                            <p className="font-medium">{fullName}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                                            <Mail className="w-5 h-5 text-red-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">Email Address</p>
                                            <p className="font-medium">{showSensitiveInfo ? email : "***@***.com"}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                                            <Phone className="w-5 h-5 text-green-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">Phone Number</p>
                                            <p className="font-medium">{showSensitiveInfo ? phone : "*** *** ****"}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                                            <CreditCard className="w-5 h-5 text-purple-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">CNIC / National ID</p>
                                            <p className="font-medium">{maskCnic(cnic)}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                                            <User className="w-5 h-5 text-amber-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">Gender</p>
                                            <p className="font-medium">{gender}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                                            <Calendar className="w-5 h-5 text-indigo-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">Date of Birth</p>
                                            <p className="font-medium">{dateOfBirth}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.section>

                        {/* Store Information */}
                        <motion.section variants={itemVariants} className="bg-white rounded-xl shadow-sm p-6">
                            <h2 className="text-xl font-bold text-gray-900 mb-6">Store Information</h2>

                            <div className="flex flex-col md:flex-row gap-6 mb-6">
                                <div className="w-24 h-24 md:w-28 md:h-28 rounded-xl border-4 border-gray-100 overflow-hidden bg-gray-50">
                                    <img
                                        src={storeLogo}
                                        alt={storeName}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                <div className="flex-1">
                                    <h3 className="text-lg font-bold text-gray-900 mb-2">{storeName}</h3>
                                    <p className="text-gray-600 mb-4">{storeDescription}</p>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                                                <Store className="w-4 h-4 text-blue-600" />
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-500">Store Category</p>
                                                <p className="font-medium">{storeCategory}</p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                                                <Calendar className="w-4 h-4 text-green-600" />
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-500">Store Created</p>
                                                <p className="font-medium">{storeCreated}</p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                                                <FileText className="w-4 h-4 text-purple-600" />
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-500">Business Registration</p>
                                                <p className="font-medium">{maskBusinessReg(businessRegNumber)}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.section>

                        {/* Store Address & Location */}
                        <motion.section variants={itemVariants} className="bg-white rounded-xl shadow-sm p-6">
                            <h2 className="text-xl font-bold text-gray-900 mb-6">Store Address & Location</h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-4">
                                    <div className="flex items-start gap-3">
                                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                            <MapPin className="w-5 h-5 text-blue-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">Country</p>
                                            <p className="font-medium">{country}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                                            <Building className="w-5 h-5 text-green-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">City</p>
                                            <p className="font-medium">{city}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                                            <MapPin className="w-5 h-5 text-purple-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">Store Address</p>
                                            <p className="font-medium">{storeAddress}</p>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <div className="mb-4">
                                        <p className="text-sm text-gray-500 mb-2">Operational Zones</p>
                                        <div className="flex flex-wrap gap-2">
                                            {operationalZones.map((zone, index) => (
                                                <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                                                    {zone}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="h-48 bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
                                        <div className="text-center">
                                            <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                                            <p className="text-gray-500">Store Location Map</p>
                                            <p className="text-sm text-gray-400">Interactive map placeholder</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.section>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-8">
                        {/* Store Performance Summary */}
                        <motion.section variants={itemVariants} className="bg-white rounded-xl shadow-sm p-6">
                            <h2 className="text-xl font-bold text-gray-900 mb-6">Store Performance</h2>

                            <div className="grid grid-cols-2 gap-4">
                                {storeStats.map((stat, index) => (
                                    <motion.div
                                        key={index}
                                        whileHover={{ y: -4 }}
                                        className="bg-gray-50 rounded-lg p-4 text-center"
                                    >
                                        <div className={`w-12 h-12 ${stat.color} rounded-full flex items-center justify-center mx-auto mb-2`}>
                                            <stat.icon className="w-6 h-6 text-white" />
                                        </div>
                                        <div className="text-2xl font-bold text-gray-900 mb-1">
                                            {stat.value}
                                            {stat.suffix && <span className="text-sm">{stat.suffix}</span>}
                                        </div>
                                        <p className="text-sm text-gray-600">{stat.label}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.section>

                        {/* Financial & Payout Information */}
                        <motion.section variants={itemVariants} className="bg-white rounded-xl shadow-sm p-6">
                            <h2 className="text-xl font-bold text-gray-900 mb-6">Financial Information</h2>

                            <div className="space-y-4">
                                <div className="p-3 bg-gray-50 rounded-lg">
                                    <p className="text-sm text-gray-500 mb-1">Bank Name</p>
                                    <p className="font-medium">{bankName}</p>
                                </div>

                                <div className="p-3 bg-gray-50 rounded-lg">
                                    <p className="text-sm text-gray-500 mb-1">Account Holder Name</p>
                                    <p className="font-medium">{accountHolderName}</p>
                                </div>

                                <div className="p-3 bg-gray-50 rounded-lg">
                                    <p className="text-sm text-gray-500 mb-1">Account Number</p>
                                    <p className="font-medium">{maskAccountNumber(accountNumber)}</p>
                                </div>

                                <div className="p-3 bg-gray-50 rounded-lg">
                                    <p className="text-sm text-gray-500 mb-1">Payout Cycle</p>
                                    <div className="flex items-center gap-2">
                                        <Calendar className="w-4 h-4 text-green-500" />
                                        <span className="font-medium">{payoutCycle}</span>
                                    </div>
                                </div>

                                <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                                    <p className="text-sm text-green-600 mb-1">Total Earnings</p>
                                    <div className="flex items-center gap-2">
                                        <DollarSign className="w-5 h-5 text-green-600" />
                                        <span className="text-2xl font-bold text-green-700">
                                            Rs {totalEarnings.toLocaleString()}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </motion.section>

                        {/* Account & Security */}
                        <motion.section variants={itemVariants} className="bg-white rounded-xl shadow-sm p-6">
                            <h2 className="text-xl font-bold text-gray-900 mb-6">Account & Security</h2>

                            <div className="space-y-4">
                                <div className="p-3 bg-gray-50 rounded-lg">
                                    <p className="text-sm text-gray-500 mb-1">Seller ID</p>
                                    <p className="font-medium">{sellerId}</p>
                                </div>

                                <div className="p-3 bg-gray-50 rounded-lg">
                                    <p className="text-sm text-gray-500 mb-1">Username</p>
                                    <p className="font-medium">{username}</p>
                                </div>

                                <div className="p-3 bg-gray-50 rounded-lg">
                                    <p className="text-sm text-gray-500 mb-1">Account Created</p>
                                    <p className="font-medium">{accountCreated}</p>
                                </div>

                                <div className="p-3 bg-gray-50 rounded-lg">
                                    <p className="text-sm text-gray-500 mb-1">Last Login</p>
                                    <div className="flex items-center gap-2">
                                        <Clock className="w-4 h-4 text-blue-500" />
                                        <span className="font-medium">{lastLogin}</span>
                                    </div>
                                </div>

                                <div className="p-3 bg-gray-50 rounded-lg">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm text-gray-500 mb-1">Two-Factor Authentication</p>
                                            <p className="font-medium">{twoFactorEnabled ? "Enabled" : "Disabled"}</p>
                                        </div>
                                        {twoFactorEnabled ? (
                                            <CheckCircle className="w-5 h-5 text-green-500" />
                                        ) : (
                                            <AlertCircle className="w-5 h-5 text-yellow-500" />
                                        )}
                                    </div>
                                </div>
                            </div>
                        </motion.section>

                        {/* Verification & Compliance */}
                        <motion.section variants={itemVariants} className="bg-white rounded-xl shadow-sm p-6">
                            <h2 className="text-xl font-bold text-gray-900 mb-6">Verification & Compliance</h2>

                            <div className="space-y-4">
                                {verificationStatus.map((status, index) => (
                                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                        <div className="flex items-center gap-3">
                                            <status.icon className={`w-5 h-5 ${status.verified ? 'text-green-600' : 'text-yellow-600'}`} />
                                            <div>
                                                <p className="font-medium text-gray-900">{status.label}</p>
                                                <p className="text-sm text-gray-500">{status.status}</p>
                                            </div>
                                        </div>
                                        {status.verified ? (
                                            <CheckCircle className="w-5 h-5 text-green-500" />
                                        ) : (
                                            <Clock className="w-5 h-5 text-yellow-500" />
                                        )}
                                    </div>
                                ))}

                                <div className="p-3 bg-blue-50 rounded-lg">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="font-medium text-blue-900">Overall Trust Score</span>
                                        <span className="font-bold text-blue-700">{trustScore}%</span>
                                    </div>
                                    <div className="w-full h-2 bg-blue-100 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full rounded-full ${trustScore > 80 ? 'bg-green-500' :
                                                trustScore > 60 ? 'bg-yellow-500' : 'bg-red-500'
                                                }`}
                                            style={{ width: `${trustScore}%` }}
                                        />
                                    </div>
                                </div>
                            </div>
                        </motion.section>

                        {/* Notifications & Preferences */}
                        <motion.section variants={itemVariants} className="bg-white rounded-xl shadow-sm p-6">
                            <h2 className="text-xl font-bold text-gray-900 mb-6">Notifications</h2>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <Bell className={`w-5 h-5 ${orderNotifications ? 'text-green-600' : 'text-gray-400'}`} />
                                        <div>
                                            <p className="font-medium text-gray-900">Order Notifications</p>
                                            <p className="text-sm text-gray-500">{orderNotifications ? 'Enabled' : 'Disabled'}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <Mail className={`w-5 h-5 ${emailAlerts ? 'text-blue-600' : 'text-gray-400'}`} />
                                        <div>
                                            <p className="font-medium text-gray-900">Email Alerts</p>
                                            <p className="text-sm text-gray-500">{emailAlerts ? 'Enabled' : 'Disabled'}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <Settings className={`w-5 h-5 ${systemMessages ? 'text-purple-600' : 'text-gray-400'}`} />
                                        <div>
                                            <p className="font-medium text-gray-900">System Messages</p>
                                            <p className="text-sm text-gray-500">{systemMessages ? 'Enabled' : 'Disabled'}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.section>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default SellerProfile;
