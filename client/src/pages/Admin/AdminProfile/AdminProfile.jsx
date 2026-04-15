import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Shield,
    CheckCircle,
    Lock,
    User,
    Mail,
    Phone,
    Calendar,
    MapPin,
    Key,
    Clock,
    Activity,
    Users,
    Store,
    Package,
    Tag,
    Bell,
    Settings,
    Eye,
    EyeOff,
    AlertCircle,
    Star,
    FileText,
    TrendingUp,
    Database,
    Server
} from 'lucide-react';
import {
    FaShieldAlt,
    FaUserCheck,
    FaUserLock,
    FaUserCog,
    FaChartLine,
    FaCog
} from 'react-icons/fa';

const AdminProfile = () => {
    const [showSensitiveInfo, setShowSensitiveInfo] = useState(false);
    const user = JSON.parse(localStorage.getItem('user')) || {};
    const loggedInAdminId = user._id;

    const [adminData, setAdminData] = useState({
        fullName: user.name || "Alexandra Chen",
        role: user.role || "Super Admin",
        avatar: "https://picsum.photos/seed/admin/200/200",
        isVerified: true,
        accountStatus: "active",
        email: user.email || "admin@ecommerceplatform.com",
        phone: "+1 (555) 987-6543",
        gender: "Female",
        dateOfBirth: "March 15, 1985",
        country: "United States",
        city: "New York",
        adminLevel: "Level 10",
        accessScope: "Full Control",
        allowedModules: ["Categories", "Orders", "Stores", "Users", "Ads", "Products", "Analytics", "Settings"],
        adminId: user._id || "ADM-2024-001",
        username: user.username || "alex_chen_admin",
        accountCreated: "January 10, 2020",
        lastLogin: "2 hours ago",
        twoFactorEnabled: true,
        passwordStrength: "strong",
        totalActions: 12457,
        recentActivities: [
            { action: "Updated product pricing", time: "30 minutes ago", module: "Products" },
            { action: "Approved new vendor store", time: "2 hours ago", module: "Stores" },
            { action: "Reviewed user reports", time: "5 hours ago", module: "Users" },
            { action: "Modified category structure", time: "1 day ago", module: "Categories" }
        ],
        lastUpdatedModules: ["Products", "Orders", "Users"],
        managedCategories: 247,
        managedStores: 586,
        managedUsers: 12543,
        managedOrders: 89476,
        notificationEnabled: true,
        alertPreferences: ["Critical", "High Priority", "Security Alerts"],
        systemEmailEnabled: true,
        adminNotes: "Primary platform administrator with full system access. Special focus on security and analytics.",
        accountRemarks: "Trusted administrator with 4+ years of platform management",
        internalTags: ["Security Lead", "Analytics Expert", "VIP Access"]
    });

    useEffect(() => {
        if (loggedInAdminId) {
            fetchProfile();
        }
    }, [loggedInAdminId]);

    const fetchProfile = async () => {
        try {
            const response = await fetch(`/api/admin/profile/${loggedInAdminId}`);
            if (response.ok) {
                const data = await response.json();
                setAdminData(prev => ({ ...prev, ...data }));
            }
        } catch (error) {
            console.error("Error fetching profile:", error);
        }
    };

    const {
        fullName,
        role,
        avatar,
        isVerified,
        accountStatus,
        email,
        phone,
        gender,
        dateOfBirth,
        country,
        city,
        adminLevel,
        accessScope,
        allowedModules,
        adminId,
        username,
        accountCreated,
        lastLogin,
        twoFactorEnabled,
        passwordStrength,
        totalActions,
        recentActivities,
        lastUpdatedModules,
        managedCategories,
        managedStores,
        managedUsers,
        managedOrders,
        notificationEnabled,
        alertPreferences,
        systemEmailEnabled,
        adminNotes,
        accountRemarks,
        internalTags
    } = adminData;

    const maskEmail = (email) => {
        if (!showSensitiveInfo) {
            const [name, domain] = email.split('@');
            return `${name.charAt(0)}*****@${domain}`;
        }
        return email;
    };

    const maskId = (id) => {
        if (!showSensitiveInfo) {
            return `${id.substring(0, 4)}****${id.substring(id.length - 3)}`;
        }
        return id;
    };

    const securityBadges = [
        {
            icon: FaShieldAlt,
            label: "Account Status",
            value: accountStatus === "active" ? "Active" : "Suspended",
            color: accountStatus === "active" ? "text-green-600" : "text-red-600",
            bgColor: accountStatus === "active" ? "bg-green-100" : "bg-red-100"
        },
        {
            icon: Lock,
            label: "2FA",
            value: twoFactorEnabled ? "Enabled" : "Disabled",
            color: twoFactorEnabled ? "text-blue-600" : "text-gray-600",
            bgColor: twoFactorEnabled ? "bg-blue-100" : "bg-gray-100"
        },
        {
            icon: Key,
            label: "Password",
            value: passwordStrength,
            color: passwordStrength === "strong" ? "text-green-600" :
                passwordStrength === "medium" ? "text-yellow-600" : "text-red-600",
            bgColor: passwordStrength === "strong" ? "bg-green-100" :
                passwordStrength === "medium" ? "bg-yellow-100" : "bg-red-100"
        }
    ];

    const permissionModules = [
        { name: "Categories", icon: Tag, color: "bg-blue-500" },
        { name: "Orders", icon: Package, color: "bg-green-500" },
        { name: "Stores", icon: Store, color: "bg-purple-500" },
        { name: "Users", icon: Users, color: "bg-red-500" },
        { name: "Ads", icon: TrendingUp, color: "bg-amber-500" },
        { name: "Products", icon: Package, color: "bg-indigo-500" },
        { name: "Analytics", icon: FaChartLine, color: "bg-teal-500" },
        { name: "Settings", icon: FaCog, color: "bg-gray-500" }
    ];

    const platformStats = [
        { icon: Tag, label: "Categories", value: managedCategories, color: "bg-blue-500" },
        { icon: Store, label: "Stores", value: managedStores, color: "bg-purple-500" },
        { icon: Users, label: "Users", value: managedUsers.toLocaleString(), color: "bg-red-500" },
        { icon: Package, label: "Orders", value: managedOrders.toLocaleString(), color: "bg-green-500" }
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

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="min-h-screen bg-gray-50 p-4 md:p-6"
        >
            <div className="max-w-7xl mx-auto">
                {/* Admin Header */}
                <motion.section variants={itemVariants} className="mb-8">
                    <div className="bg-gradient-to-r from-gray-900 to-blue-900 rounded-2xl overflow-hidden shadow-lg">
                        <div className="p-6 md:p-8">
                            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: 'spring', stiffness: 200 }}
                                    className="relative"
                                >
                                    <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl border-4 border-white/20 bg-white/10 backdrop-blur-sm overflow-hidden">
                                        <img
                                            src={avatar}
                                            alt={fullName}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    {isVerified && (
                                        <div className="absolute -bottom-2 -right-2 bg-blue-600 text-white p-1.5 rounded-full border-2 border-white shadow-lg">
                                            <CheckCircle className="w-5 h-5" />
                                        </div>
                                    )}
                                </motion.div>

                                <div className="flex-1 text-white">
                                    <div className="flex flex-wrap items-center gap-2 mb-3">
                                        <h1 className="text-2xl md:text-3xl font-bold">{fullName}</h1>
                                        <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium">
                                            {role}
                                        </span>
                                        {isVerified && (
                                            <span className="px-3 py-1 bg-blue-600/80 backdrop-blur-sm rounded-full text-sm font-medium flex items-center gap-1">
                                                <CheckCircle className="w-4 h-4" />
                                                Verified Admin
                                            </span>
                                        )}
                                    </div>

                                    <p className="text-gray-300 mb-6">Platform Administrator • Full System Access</p>

                                    <div className="flex flex-wrap gap-4 items-center">
                                        {securityBadges.map((badge, index) => (
                                            <div
                                                key={index}
                                                className={`${badge.bgColor} ${badge.color} px-4 py-2 rounded-lg flex items-center gap-2`}
                                            >
                                                <badge.icon className="w-4 h-4" />
                                                <span className="font-medium">{badge.label}:</span>
                                                <span className="font-bold">{badge.value}</span>
                                            </div>
                                        ))}
                                        <NavLink
                                            to="/admin-dashboard/edit-profile"
                                            className="ml-auto flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-all shadow-lg hover:shadow-blue-500/50"
                                        >
                                            <Settings className="w-4 h-4" />
                                            <span>Edit Profile</span>
                                        </NavLink>
                                    </div>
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
                                            <p className="font-medium">{maskEmail(email)}</p>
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
                                            <User className="w-5 h-5 text-purple-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">Gender</p>
                                            <p className="font-medium">{gender}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                                            <Calendar className="w-5 h-5 text-amber-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">Date of Birth</p>
                                            <p className="font-medium">{dateOfBirth}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                                            <MapPin className="w-5 h-5 text-indigo-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">Location</p>
                                            <p className="font-medium">{city}, {country}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.section>

                        {/* Admin Role & Permissions */}
                        <motion.section variants={itemVariants} className="bg-white rounded-xl shadow-sm p-6">
                            <h2 className="text-xl font-bold text-gray-900 mb-6">Role & Permissions</h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <p className="text-sm text-gray-500 mb-1">Admin Level</p>
                                    <div className="flex items-center gap-2">
                                        <Shield className="w-5 h-5 text-blue-600" />
                                        <span className="text-2xl font-bold text-gray-900">{adminLevel}</span>
                                    </div>
                                </div>

                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <p className="text-sm text-gray-500 mb-1">Access Scope</p>
                                    <div className="flex items-center gap-2">
                                        <Key className="w-5 h-5 text-green-600" />
                                        <span className="text-xl font-bold text-gray-900">{accessScope}</span>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="font-medium text-gray-900 mb-4">Allowed Modules</h3>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                    {permissionModules.map((module, index) => (
                                        <div
                                            key={index}
                                            className={`p-3 rounded-lg border ${allowedModules.includes(module.name)
                                                ? `${module.color.replace('bg-', 'border-')} bg-opacity-10`
                                                : 'border-gray-200 bg-gray-50 opacity-50'
                                                }`}
                                        >
                                            <div className="flex items-center gap-2">
                                                <div className={`w-8 h-8 ${module.color} rounded flex items-center justify-center`}>
                                                    <module.icon className="w-4 h-4 text-white" />
                                                </div>
                                                <span className="font-medium text-gray-900">{module.name}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.section>

                        {/* Activity & System Logs */}
                        <motion.section variants={itemVariants} className="bg-white rounded-xl shadow-sm p-6">
                            <h2 className="text-xl font-bold text-gray-900 mb-6">Activity & System Logs</h2>

                            <div className="mb-6">
                                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <Activity className="w-5 h-5 text-blue-600" />
                                        <div>
                                            <p className="text-sm text-gray-500">Total Actions Performed</p>
                                            <p className="text-2xl font-bold text-gray-900">{totalActions.toLocaleString()}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="font-medium text-gray-900 mb-4">Recent Activities</h3>
                                <div className="space-y-4">
                                    {recentActivities.map((activity, index) => (
                                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                                    <Activity className="w-5 h-5 text-blue-600" />
                                                </div>
                                                <div>
                                                    <p className="font-medium text-gray-900">{activity.action}</p>
                                                    <p className="text-sm text-gray-500">{activity.module}</p>
                                                </div>
                                            </div>
                                            <span className="text-sm text-gray-500">{activity.time}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.section>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-8">
                        {/* Account & Security */}
                        <motion.section variants={itemVariants} className="bg-white rounded-xl shadow-sm p-6">
                            <h2 className="text-xl font-bold text-gray-900 mb-6">Account & Security</h2>

                            <div className="space-y-4">
                                <div className="p-3 bg-gray-50 rounded-lg">
                                    <p className="text-sm text-gray-500 mb-1">Admin ID</p>
                                    <p className="font-medium text-gray-900">{maskId(adminId)}</p>
                                </div>

                                <div className="p-3 bg-gray-50 rounded-lg">
                                    <p className="text-sm text-gray-500 mb-1">Username</p>
                                    <p className="font-medium text-gray-900">{username}</p>
                                </div>

                                <div className="p-3 bg-gray-50 rounded-lg">
                                    <p className="text-sm text-gray-500 mb-1">Account Created</p>
                                    <div className="flex items-center gap-2">
                                        <Calendar className="w-4 h-4 text-gray-500" />
                                        <span className="font-medium">{accountCreated}</span>
                                    </div>
                                </div>

                                <div className="p-3 bg-gray-50 rounded-lg">
                                    <p className="text-sm text-gray-500 mb-1">Last Login</p>
                                    <div className="flex items-center gap-2">
                                        <Clock className="w-4 h-4 text-green-500" />
                                        <span className="font-medium text-green-600">{lastLogin}</span>
                                    </div>
                                </div>
                            </div>
                        </motion.section>

                        {/* Platform Responsibilities */}
                        <motion.section variants={itemVariants} className="bg-white rounded-xl shadow-sm p-6">
                            <h2 className="text-xl font-bold text-gray-900 mb-6">Platform Responsibilities</h2>

                            <div className="grid grid-cols-2 gap-4">
                                {platformStats.map((stat, index) => (
                                    <motion.div
                                        key={index}
                                        whileHover={{ y: -4 }}
                                        className="bg-gray-50 rounded-lg p-4 text-center"
                                    >
                                        <div className={`w-12 h-12 ${stat.color} rounded-full flex items-center justify-center mx-auto mb-2`}>
                                            <stat.icon className="w-6 h-6 text-white" />
                                        </div>
                                        <div className="text-xl font-bold text-gray-900 mb-1">
                                            {stat.value}
                                        </div>
                                        <p className="text-sm text-gray-600">{stat.label}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.section>

                        {/* Notifications & Preferences */}
                        <motion.section variants={itemVariants} className="bg-white rounded-xl shadow-sm p-6">
                            <h2 className="text-xl font-bold text-gray-900 mb-6">Notifications & Preferences</h2>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <Bell className={`w-5 h-5 ${notificationEnabled ? 'text-green-600' : 'text-gray-400'}`} />
                                        <div>
                                            <p className="font-medium text-gray-900">Notifications</p>
                                            <p className="text-sm text-gray-500">{notificationEnabled ? 'Enabled' : 'Disabled'}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-3 bg-gray-50 rounded-lg">
                                    <p className="font-medium text-gray-900 mb-2">Alert Preferences</p>
                                    <div className="flex flex-wrap gap-2">
                                        {alertPreferences.map((pref, index) => (
                                            <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                                                {pref}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <Settings className={`w-5 h-5 ${systemEmailEnabled ? 'text-blue-600' : 'text-gray-400'}`} />
                                        <div>
                                            <p className="font-medium text-gray-900">System Emails</p>
                                            <p className="text-sm text-gray-500">{systemEmailEnabled ? 'Enabled' : 'Disabled'}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.section>

                        {/* Admin Meta Information */}
                        <motion.section variants={itemVariants} className="bg-white rounded-xl shadow-sm p-6">
                            <h2 className="text-xl font-bold text-gray-900 mb-6">Admin Information</h2>

                            <div className="space-y-4">
                                <div className="p-3 bg-blue-50 rounded-lg">
                                    <div className="flex items-center gap-2 mb-2">
                                        <FileText className="w-5 h-5 text-blue-600" />
                                        <span className="font-medium text-blue-900">Admin Notes</span>
                                    </div>
                                    <p className="text-sm text-blue-700">{adminNotes}</p>
                                </div>

                                <div className="p-3 bg-gray-50 rounded-lg">
                                    <p className="text-sm text-gray-500 mb-1">Account Remarks</p>
                                    <p className="font-medium text-gray-900">{accountRemarks}</p>
                                </div>

                                <div className="p-3 bg-gray-50 rounded-lg">
                                    <p className="text-sm text-gray-500 mb-2">Internal Tags</p>
                                    <div className="flex flex-wrap gap-2">
                                        {internalTags.map((tag, index) => (
                                            <span key={index} className="px-3 py-1 bg-purple-100 text-purple-800 text-sm rounded-full">
                                                {tag}
                                            </span>
                                        ))}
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

export default AdminProfile;