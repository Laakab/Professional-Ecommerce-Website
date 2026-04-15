import React from 'react';
import { motion } from 'framer-motion';
import {
    User, Mail, Phone, IdCard, Calendar, MapPin,
    Car, Shield, CreditCard, FileText, Star,
    CheckCircle, XCircle, Clock, DollarSign,
    ShieldCheck, AlertCircle, Wifi, WifiOff,
    Package, TrendingUp, Home, Navigation
} from 'lucide-react';
import { FaMotorcycle, FaCar, FaTruck } from 'react-icons/fa';

const DeliverProfile = () => {
    const [deliveryPerson, setDeliveryPerson] = React.useState(null);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const fetchProfile = async () => {
            try {
                const user = JSON.parse(localStorage.getItem('user'));
                if (!user) {
                    setLoading(false);
                    return;
                }
                const response = await fetch(`/api/delivery/profile?deliveryBoyId=${user._id}`);
                const data = await response.json();
                if (response.ok) {
                    setDeliveryPerson({
                        ...data,
                        profilePhoto: data.profilePhoto || data.profileImage,
                        drivingLicense: data.drivingLicense || data.licenseNumber, // Fix: backend sends drivingLicense or fallback licenseNumber
                        deliveryZone: data.deliveryZone || data.deliveryArea, // Fix: backend sends deliveryZone or fallback deliveryArea
                        // Defaults for missing backend fields
                        isVerified: true,
                        availability: 'online',
                        accountStatus: data.status || 'active',
                        totalDeliveries: 0,
                        activeDeliveries: 0,
                        cancelledDeliveries: 0
                    });
                }
            } catch (error) {
                console.error("Error fetching profile:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, []);

    if (loading) return <div className="p-8 text-center">Loading Profile...</div>;

    const {
        // Header & Identity
        profilePhoto,
        fullName,
        role = 'Delivery Partner',
        isVerified,
        availability,

        // Personal Information
        email,
        phone,
        cnic,
        gender,
        dateOfBirth,
        bloodGroup,

        // Address & Location
        country,
        city,
        address,
        deliveryZone,
        preferredArea,

        // Vehicle Information
        vehicleType = 'bike',
        vehicleRegNumber,
        drivingLicense,
        licenseExpiry,
        vehicleOwnership,

        // Account & Security
        deliveryId,
        username,
        accountCreated,
        lastLogin,
        twoFactorEnabled,
        accountStatus,

        // Performance
        totalDeliveries,
        activeDeliveries,
        cancelledDeliveries,
        avgDeliveryTime,
        customerRating,

        // Earnings
        totalEarnings,
        monthlyEarnings,
        completedShifts,
        currentBalance,

        // Documents Verification
        idVerified,
        licenseVerified,
        vehicleVerified,
    } = deliveryPerson || {};

    // Helper functions
    const maskSensitiveInfo = (text, visibleChars = 4) => {
        if (!text) return 'Not provided';
        if (text.length <= visibleChars) return text;
        return `${text.slice(0, visibleChars)}${'*'.repeat(text.length - visibleChars)}`;
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(amount);
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'active':
            case 'online':
            case 'verified':
                return 'bg-green-100 text-green-800';
            case 'pending':
                return 'bg-yellow-100 text-yellow-800';
            case 'offline':
                return 'bg-gray-100 text-gray-800';
            case 'suspended':
            case 'on-delivery':
                return 'bg-blue-100 text-blue-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    // Safe replace function
    const getAvailabilityLabel = (status) => {
        return status ? status.toString().replace('-', ' ') : 'Offline';
    };

    const getVehicleIcon = (type) => {
        switch (type.toLowerCase()) {
            case 'car':
                return <FaCar className="w-5 h-5" />;
            case 'van':
                return <FaTruck className="w-5 h-5" />;
            default:
                return <FaMotorcycle className="w-5 h-5" />;
        }
    };

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.4,
            },
        },
    };

    const cardHoverVariants = {
        rest: { y: 0 },
        hover: { y: -4 },
    };

    // Main component render
    return (
        <motion.div
            className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
        >
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <motion.div variants={itemVariants}>
                    <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
                        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                            {/* Profile Avatar */}
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                className="relative"
                            >
                                <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center overflow-hidden">
                                    {profilePhoto ? (
                                        <img
                                            src={profilePhoto}
                                            alt={fullName}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <User className="w-12 h-12 md:w-16 md:h-16 text-indigo-600" />
                                    )}
                                </div>
                                {/* Availability Badge */}
                                <div className={`absolute -bottom-2 -right-2 px-3 py-1 rounded-full flex items-center gap-1.5 text-sm font-medium ${getStatusColor(availability)}`}>
                                    {availability === 'online' ? (
                                        <Wifi className="w-3.5 h-3.5" />
                                    ) : (
                                        <WifiOff className="w-3.5 h-3.5" />
                                    )}
                                    <span className="capitalize">{getAvailabilityLabel(availability)}</span>
                                </div>
                            </motion.div>

                            {/* Header Info */}
                            <div className="flex-1">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                    <div>
                                        <div className="flex items-center gap-3 mb-2">
                                            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                                                {fullName || 'Delivery Partner'}
                                            </h1>
                                            {isVerified && (
                                                <motion.div
                                                    initial={{ scale: 0 }}
                                                    animate={{ scale: 1 }}
                                                    className="flex items-center gap-1 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium"
                                                >
                                                    <ShieldCheck className="w-4 h-4" />
                                                    Verified
                                                </motion.div>
                                            )}
                                        </div>
                                        <p className="text-gray-600 mb-3">{role}</p>

                                        {/* Stats Summary */}
                                        <div className="flex flex-wrap gap-4">
                                            <div className="flex items-center gap-2 text-gray-700">
                                                <Package className="w-4 h-4" />
                                                <span className="font-semibold">{totalDeliveries}</span>
                                                <span className="text-sm">Deliveries</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-gray-700">
                                                <Star className="w-4 h-4 text-yellow-500" />
                                                <span className="font-semibold">{customerRating || 'N/A'}</span>
                                                <span className="text-sm">Rating</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-gray-700">
                                                <DollarSign className="w-4 h-4 text-green-500" />
                                                <span className="font-semibold">{formatCurrency(totalEarnings)}</span>
                                                <span className="text-sm">Earned</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Account Status */}
                                    <div className={`px-4 py-2 rounded-lg ${accountStatus === 'active' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                                        <div className="flex items-center gap-2 font-medium">
                                            {accountStatus === 'active' ? (
                                                <CheckCircle className="w-5 h-5" />
                                            ) : (
                                                <XCircle className="w-5 h-5" />
                                            )}
                                            <span className="capitalize">{accountStatus} Account</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left Column */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Personal Information */}
                        <motion.section
                            variants={itemVariants}
                            whileHover="hover"
                            initial="rest"
                            animate="rest"
                        >
                            <motion.div
                                variants={cardHoverVariants}
                                className="bg-white rounded-2xl shadow-sm p-6"
                            >
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-2 bg-indigo-50 rounded-lg">
                                        <User className="w-6 h-6 text-indigo-600" />
                                    </div>
                                    <h2 className="text-xl font-bold text-gray-900">Personal Information</h2>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <InfoItem icon={User} label="Full Name" value={fullName} />
                                    <InfoItem icon={Mail} label="Email" value={email} />
                                    <InfoItem icon={Phone} label="Phone" value={phone} />
                                    <InfoItem icon={IdCard} label="CNIC/ID" value={maskSensitiveInfo(cnic)} />
                                    <InfoItem icon={User} label="Gender" value={gender} />
                                    <InfoItem icon={Calendar} label="Date of Birth" value={formatDate(dateOfBirth)} />
                                    {bloodGroup && <InfoItem label="Blood Group" value={bloodGroup} />}
                                </div>
                            </motion.div>
                        </motion.section>

                        {/* Address & Location */}
                        <motion.section variants={itemVariants}>
                            <div className="bg-white rounded-2xl shadow-sm p-6">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-2 bg-green-50 rounded-lg">
                                        <MapPin className="w-6 h-6 text-green-600" />
                                    </div>
                                    <h2 className="text-xl font-bold text-gray-900">Address & Location</h2>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <InfoItem icon={MapPin} label="Country" value={country} />
                                    <InfoItem icon={MapPin} label="City" value={city} />
                                    <div className="md:col-span-2">
                                        <InfoItem icon={Home} label="Complete Address" value={address} />
                                    </div>
                                    <InfoItem icon={Navigation} label="Delivery Zone" value={deliveryZone} />
                                    <InfoItem icon={MapPin} label="Preferred Area" value={preferredArea} />
                                </div>
                            </div>
                        </motion.section>

                        {/* Vehicle Information */}
                        <motion.section variants={itemVariants}>
                            <div className="bg-white rounded-2xl shadow-sm p-6">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-2 bg-orange-50 rounded-lg">
                                        <Car className="w-6 h-6 text-orange-600" />
                                    </div>
                                    <h2 className="text-xl font-bold text-gray-900">Vehicle Information</h2>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                        <div className="p-2 bg-white rounded-lg shadow-sm">
                                            {getVehicleIcon(vehicleType)}
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-600">Vehicle Type</p>
                                            <p className="font-semibold capitalize">{vehicleType}</p>
                                        </div>
                                    </div>
                                    <InfoItem label="Registration No" value={vehicleRegNumber} />
                                    <InfoItem label="Driving License" value={maskSensitiveInfo(drivingLicense, 6)} />
                                    <InfoItem icon={Calendar} label="License Expiry" value={formatDate(licenseExpiry)} />
                                    <div className="md:col-span-2">
                                        <InfoItem label="Ownership Status" value={vehicleOwnership} />
                                    </div>
                                </div>
                            </div>
                        </motion.section>

                        {/* Documents Verification */}
                        <motion.section variants={itemVariants}>
                            <div className="bg-white rounded-2xl shadow-sm p-6">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-2 bg-purple-50 rounded-lg">
                                        <FileText className="w-6 h-6 text-purple-600" />
                                    </div>
                                    <h2 className="text-xl font-bold text-gray-900">Documents & Verification</h2>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <VerificationCard
                                        title="ID Verification"
                                        verified={idVerified}
                                        description="Government ID verification"
                                    />
                                    <VerificationCard
                                        title="License Verification"
                                        verified={licenseVerified}
                                        description="Driving license verification"
                                    />
                                    <VerificationCard
                                        title="Vehicle Verification"
                                        verified={vehicleVerified}
                                        description="Vehicle registration & insurance"
                                    />
                                </div>
                            </div>
                        </motion.section>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-6">
                        {/* Account & Security */}
                        <motion.section variants={itemVariants}>
                            <div className="bg-white rounded-2xl shadow-sm p-6">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-2 bg-blue-50 rounded-lg">
                                        <Shield className="w-6 h-6 text-blue-600" />
                                    </div>
                                    <h2 className="text-xl font-bold text-gray-900">Account & Security</h2>
                                </div>
                                <div className="space-y-4">
                                    <InfoItem label="Delivery ID" value={deliveryId} />
                                    <InfoItem label="Username" value={username} />
                                    <InfoItem icon={Calendar} label="Account Created" value={formatDate(accountCreated)} />
                                    <InfoItem icon={Clock} label="Last Login" value={formatDate(lastLogin)} />
                                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                        <span className="text-gray-700">2FA Status</span>
                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${twoFactorEnabled ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                                            {twoFactorEnabled ? 'Enabled' : 'Disabled'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </motion.section>

                        {/* Performance Summary */}
                        <motion.section variants={itemVariants}>
                            <div className="bg-white rounded-2xl shadow-sm p-6">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-2 bg-yellow-50 rounded-lg">
                                        <TrendingUp className="w-6 h-6 text-yellow-600" />
                                    </div>
                                    <h2 className="text-xl font-bold text-gray-900">Performance Summary</h2>
                                </div>
                                <div className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <StatCard
                                            label="Total Delivered"
                                            value={totalDeliveries}
                                            color="text-blue-600"
                                            bgColor="bg-blue-50"
                                        />
                                        <StatCard
                                            label="Active"
                                            value={activeDeliveries}
                                            color="text-green-600"
                                            bgColor="bg-green-50"
                                        />
                                        <StatCard
                                            label="Cancelled"
                                            value={cancelledDeliveries}
                                            color="text-red-600"
                                            bgColor="bg-red-50"
                                        />
                                        <StatCard
                                            label="Avg Time"
                                            value={avgDeliveryTime ? `${avgDeliveryTime} min` : 'N/A'}
                                            color="text-purple-600"
                                            bgColor="bg-purple-50"
                                        />
                                    </div>

                                    {/* Customer Rating */}
                                    <div className="p-4 bg-gray-50 rounded-lg">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-gray-700">Customer Rating</span>
                                            <div className="flex items-center gap-1">
                                                {customerRating ? (
                                                    <>
                                                        {[...Array(5)].map((_, i) => (
                                                            <Star
                                                                key={i}
                                                                className={`w-4 h-4 ${i < Math.floor(customerRating) ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`}
                                                            />
                                                        ))}
                                                        <span className="ml-2 font-semibold">{customerRating}</span>
                                                    </>
                                                ) : (
                                                    <span className="text-gray-500">No ratings yet</span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.section>

                        {/* Earnings & Work Stats */}
                        <motion.section variants={itemVariants}>
                            <div className="bg-white rounded-2xl shadow-sm p-6">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-2 bg-green-50 rounded-lg">
                                        <CreditCard className="w-6 h-6 text-green-600" />
                                    </div>
                                    <h2 className="text-xl font-bold text-gray-900">Earnings & Work</h2>
                                </div>
                                <div className="space-y-4">
                                    <EarningItem
                                        label="Total Earnings"
                                        value={formatCurrency(totalEarnings)}
                                        highlight
                                    />
                                    <EarningItem
                                        label="This Month"
                                        value={formatCurrency(monthlyEarnings)}
                                    />
                                    <EarningItem
                                        label="Completed Shifts"
                                        value={completedShifts}
                                    />
                                    <EarningItem
                                        label="Current Balance"
                                        value={formatCurrency(currentBalance)}
                                    />
                                </div>
                            </div>
                        </motion.section>

                        {/* Sticky Panel on Desktop */}
                        <motion.div
                            variants={itemVariants}
                            className="hidden lg:block sticky top-6"
                        >
                            <div className="bg-gradient-to-br from-indigo-500 to-blue-600 rounded-2xl p-6 text-white">
                                <div className="flex items-center gap-3 mb-4">
                                    <ShieldCheck className="w-6 h-6" />
                                    <h3 className="font-bold text-lg">Profile Summary</h3>
                                </div>
                                <div className="space-y-3">
                                    <div className="flex justify-between">
                                        <span className="text-blue-100">Verification</span>
                                        <span className="font-semibold">
                                            {idVerified && licenseVerified && vehicleVerified ? 'Complete' : 'Pending'}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-blue-100">Account Status</span>
                                        <span className="font-semibold capitalize">{accountStatus}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-blue-100">Availability</span>
                                        <span className="font-semibold capitalize">{getAvailabilityLabel(availability)}</span>
                                    </div>
                                    <div className="pt-3 border-t border-blue-400">
                                        <div className="flex justify-between text-lg">
                                            <span className="font-bold">Delivery Score</span>
                                            <span className="font-bold">
                                                {customerRating ? `${customerRating}/5` : 'N/A'}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

// Sub-components
const InfoItem = ({ icon: Icon, label, value }) => (
    <div className="p-3 bg-gray-50 rounded-lg">
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
            {Icon && <Icon className="w-4 h-4" />}
            {label}
        </div>
        <p className="font-medium text-gray-900 break-words">
            {value || 'Not provided'}
        </p>
    </div>
);

const StatCard = ({ label, value, color, bgColor }) => (
    <div className={`${bgColor} p-4 rounded-lg`}>
        <p className="text-sm text-gray-600 mb-1">{label}</p>
        <p className={`text-2xl font-bold ${color}`}>{value}</p>
    </div>
);

const VerificationCard = ({ title, verified, description }) => (
    <div className="p-4 border rounded-xl">
        <div className="flex items-center gap-3 mb-2">
            {verified ? (
                <CheckCircle className="w-5 h-5 text-green-600" />
            ) : (
                <AlertCircle className="w-5 h-5 text-yellow-600" />
            )}
            <h3 className="font-semibold text-gray-900">{title}</h3>
        </div>
        <p className="text-sm text-gray-600 mb-3">{description}</p>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${verified ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
            {verified ? 'Verified' : 'Pending'}
        </span>
    </div>
);

const EarningItem = ({ label, value, highlight = false }) => (
    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
        <span className="text-gray-700">{label}</span>
        <span className={`font-bold ${highlight ? 'text-green-600 text-lg' : 'text-gray-900'}`}>
            {value}
        </span>
    </div>
);

export default DeliverProfile;