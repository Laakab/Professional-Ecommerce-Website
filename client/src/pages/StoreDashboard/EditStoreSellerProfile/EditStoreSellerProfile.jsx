import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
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
    Settings,
    Eye,
    EyeOff,
    Star,
    Users,
    Truck,
    Award,
    AlertCircle,
    ChevronRight,
    Camera,
    Upload,
    X,
    Save,
    RotateCcw,
    Globe,
    Briefcase,
    Home,
    Wallet,
    Lock,
    Bell
} from 'lucide-react';
import {
    FaStore,
    FaUserCheck,
    FaUserShield,
    FaChartLine,
    FaMoneyCheckAlt,
    FaClipboardCheck,
    FaEdit,
    FaCamera
} from 'react-icons/fa';

const EditStoreSellerProfile = () => {
    // Initial form data with default values
    const [formData, setFormData] = useState({
        // Personal Information
        fullName: "Muhammad Ali",
        role: "Store Owner",
        profilePhoto: "https://picsum.photos/seed/seller/200/200",
        email: "m.ali@techhaven.com",
        phone: "+92 300 1234567",
        cnic: "12345-6789012-3",
        gender: "Male",
        dateOfBirth: "1988-01-15",

        // Location Information
        country: "Pakistan",
        city: "Lahore",
        storeAddress: "123 Main Street, Gulberg, Lahore",
        operationalZones: ["Lahore", "Islamabad", "Karachi", "Rawalpindi"],

        // Financial Information
        bankName: "National Bank",
        accountHolderName: "Muhammad Ali",
        accountNumber: "1234-5678-9012-3456",
        payoutCycle: "Weekly",

        // Account Information
        username: "muhammad_ali_store",

        // Settings
        orderNotifications: true,
        emailAlerts: true,
        systemMessages: true,
        twoFactorEnabled: true
    });

    const [originalData, setOriginalData] = useState({});
    const [isSaving, setIsSaving] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [showSensitiveInfo, setShowSensitiveInfo] = useState(false);
    const [activeSection, setActiveSection] = useState('personal');
    const [profilePhotoPreview, setProfilePhotoPreview] = useState(null);
    const [errors, setErrors] = useState({});

    // Load initial data from API
    useEffect(() => {
        const fetchProfileData = async () => {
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
                        // Transform date formats if needed
                        const transformedData = {
                            ...formData,
                            ...data,
                            dateOfBirth: data.dateOfBirth ? data.dateOfBirth.split(' ')[0] : formData.dateOfBirth
                        };
                        setFormData(transformedData);
                        setOriginalData(transformedData);
                    }
                }
            } catch (error) {
                console.error("Failed to fetch profile data:", error);
            }
        };

        fetchProfileData();
    }, []);

    const handleChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));

        // Clear error for this field
        if (errors[field]) {
            setErrors(prev => ({
                ...prev,
                [field]: ''
            }));
        }
    };

    const handleNestedChange = (section, field, value) => {
        setFormData(prev => ({
            ...prev,
            [section]: {
                ...prev[section],
                [field]: value
            }
        }));
    };

    const handleArrayChange = (arrayName, value) => {
        setFormData(prev => ({
            ...prev,
            [arrayName]: value.split(',').map(item => item.trim()).filter(item => item)
        }));
    };

    const handleImageUpload = (type, event) => {
        const file = event.target.files[0];
        if (!file) return;

        // Validate file type
        if (!file.type.startsWith('image/')) {
            alert('Please upload an image file');
            return;
        }

        // Validate file size (max 2MB)
        if (file.size > 2 * 1024 * 1024) {
            alert('Image size should be less than 2MB');
            return;
        }

        const reader = new FileReader();
        reader.onloadend = () => {
            const previewUrl = reader.result;
            if (type === 'profile') {
                setProfilePhotoPreview(previewUrl);
                handleChange('profilePhoto', previewUrl);
            }
        };
        reader.readAsDataURL(file);
    };

    const removeImage = (type) => {
        if (type === 'profile') {
            setProfilePhotoPreview(null);
            handleChange('profilePhoto', '');
        }
    };

    const validateForm = () => {
        const newErrors = {};

        // Required field validation
        if (!formData.fullName?.trim()) newErrors.fullName = 'Full name is required';
        if (!formData.email?.trim()) newErrors.email = 'Email is required';
        if (!formData.phone?.trim()) newErrors.phone = 'Phone number is required';
        if (!formData.country?.trim()) newErrors.country = 'Country is required';
        if (!formData.city?.trim()) newErrors.city = 'City is required';
        if (!formData.storeAddress?.trim()) newErrors.storeAddress = 'Store address is required';
        if (!formData.bankName?.trim()) newErrors.bankName = 'Bank name is required';
        if (!formData.accountHolderName?.trim()) newErrors.accountHolderName = 'Account holder name is required';
        if (!formData.accountNumber?.trim()) newErrors.accountNumber = 'Account number is required';

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (formData.email && !emailRegex.test(formData.email)) {
            newErrors.email = 'Invalid email format';
        }

        // Phone validation (basic)
        const phoneRegex = /^\+?[\d\s\-\(\)]+$/;
        if (formData.phone && !phoneRegex.test(formData.phone)) {
            newErrors.phone = 'Invalid phone number format';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSave = async () => {
        if (!validateForm()) {
            alert('Please fix the errors before saving');
            return;
        }

        setIsSaving(true);
        try {
            const userStr = localStorage.getItem('user');
            let sellerId = null;
            let storeId = null;
            if (userStr) {
                const user = JSON.parse(userStr);
                sellerId = user._id || user.id;
                storeId = user.storeId || `store-${sellerId}`;
            }

            if (!sellerId) {
                alert("Please login first");
                setIsSaving(false);
                return;
            }

            // Prepare data for API
            const payload = {
                ...formData,
                sellerId,
                storeId,
                lastUpdated: new Date().toISOString()
            };

            const response = await fetch('/api/seller/profile', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                const updatedData = await response.json();
                setOriginalData(updatedData);
                setShowSuccess(true);
                setTimeout(() => setShowSuccess(false), 3000);
            } else {
                throw new Error('Failed to save profile');
            }
        } catch (error) {
            console.error("Error saving profile:", error);
            alert("Failed to save profile. Please try again.");
        } finally {
            setIsSaving(false);
        }
    };

    const handleReset = () => {
        setFormData(originalData);
        setProfilePhotoPreview(null);
        setErrors({});
    };

    const hasChanges = JSON.stringify(formData) !== JSON.stringify(originalData);

    const navigationSections = [
        { id: 'personal', label: 'Personal Info', icon: <User size={20} /> },
        { id: 'location', label: 'Location', icon: <MapPin size={20} /> },
        { id: 'financial', label: 'Financial', icon: <DollarSign size={20} /> },
        { id: 'account', label: 'Account', icon: <Settings size={20} /> },
        { id: 'notifications', label: 'Notifications', icon: <Bell size={20} /> }
    ];

    const sectionVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.3 } }
    };

    const renderInput = (label, name, value, type = 'text', placeholder = '', required = false, options = []) => (
        <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            {type === 'select' ? (
                <select
                    value={value}
                    onChange={(e) => handleChange(name, e.target.value)}
                    className={`w-full px-4 py-3 border ${errors[name] ? 'border-red-500' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                >
                    <option value="">Select {label}</option>
                    {options.map(option => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                </select>
            ) : type === 'textarea' ? (
                <textarea
                    value={value}
                    onChange={(e) => handleChange(name, e.target.value)}
                    rows="3"
                    className={`w-full px-4 py-3 border ${errors[name] ? 'border-red-500' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                    placeholder={placeholder}
                />
            ) : (
                <input
                    type={type}
                    value={value}
                    onChange={(e) => handleChange(name, e.target.value)}
                    className={`w-full px-4 py-3 border ${errors[name] ? 'border-red-500' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                    placeholder={placeholder}
                />
            )}
            {errors[name] && (
                <p className="mt-1 text-sm text-red-600">{errors[name]}</p>
            )}
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50 p-4 md:p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={sectionVariants}
                    className="mb-8"
                >
                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 md:p-8">
                        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center">
                                    <FaEdit className="w-8 h-8 text-blue-600" />
                                </div>
                                <div className="text-white">
                                    <h1 className="text-2xl md:text-3xl font-bold mb-2">Edit Profile</h1>
                                    <p className="text-blue-200">Update your personal information</p>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={handleSave}
                                    disabled={!hasChanges || isSaving}
                                    className={`flex items-center justify-center px-6 py-3 rounded-xl font-bold transition-all ${hasChanges && !isSaving ? 'bg-white text-blue-600 hover:bg-gray-100' : 'bg-gray-200 text-gray-500 cursor-not-allowed'}`}
                                >
                                    {isSaving ? (
                                        <>
                                            <motion.div
                                                animate={{ rotate: 360 }}
                                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                                className="w-5 h-5 mr-3 border-2 border-blue-600 border-t-transparent rounded-full"
                                            />
                                            Saving...
                                        </>
                                    ) : (
                                        <>
                                            <Save size={18} className="mr-2" />
                                            Save Changes
                                        </>
                                    )}
                                </motion.button>

                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={handleReset}
                                    disabled={!hasChanges}
                                    className={`flex items-center justify-center px-6 py-3 rounded-xl font-bold transition-all ${hasChanges ? 'border-2 border-white text-white hover:bg-white/10' : 'border-2 border-white/50 text-white/50 cursor-not-allowed'}`}
                                >
                                    <RotateCcw size={18} className="mr-2" />
                                    Reset
                                </motion.button>
                            </div>
                        </div>

                        <AnimatePresence>
                            {showSuccess && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="mt-4 bg-green-100 text-green-800 px-4 py-3 rounded-xl flex items-center"
                                >
                                    <CheckCircle size={18} className="mr-2" />
                                    Profile updated successfully!
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar Navigation */}
                    <motion.div
                        variants={sectionVariants}
                        className="lg:w-1/4"
                    >
                        <div className="bg-white rounded-2xl shadow-sm p-4 mb-6">
                            <h3 className="font-bold text-gray-900 mb-4">Navigation</h3>
                            <div className="space-y-2">
                                {navigationSections.map(section => (
                                    <button
                                        key={section.id}
                                        onClick={() => setActiveSection(section.id)}
                                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeSection === section.id ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-500' : 'hover:bg-gray-50 text-gray-700'}`}
                                    >
                                        {section.icon}
                                        <span className="font-medium">{section.label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl shadow-sm p-4">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-bold text-gray-900">Security</h3>
                                <Eye className="w-5 h-5 text-gray-400" />
                            </div>
                            <div className="space-y-3">
                                <label className="flex items-center">
                                    <input
                                        type="checkbox"
                                        checked={showSensitiveInfo}
                                        onChange={(e) => setShowSensitiveInfo(e.target.checked)}
                                        className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                                    />
                                    <span className="ml-3 text-gray-700">Show sensitive information</span>
                                </label>

                                <div className="pt-3 border-t border-gray-200">
                                    <label className="flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={formData.twoFactorEnabled}
                                            onChange={(e) => handleChange('twoFactorEnabled', e.target.checked)}
                                            className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                                        />
                                        <span className="ml-3 text-gray-700">Two-Factor Authentication</span>
                                    </label>
                                    <p className="text-sm text-gray-500 mt-1 ml-8">Add an extra layer of security to your account</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Main Content */}
                    <div className="lg:w-3/4">
                        <motion.div
                            key={activeSection}
                            initial="hidden"
                            animate="visible"
                            variants={sectionVariants}
                            className="space-y-8"
                        >
                            {/* Personal Information Section */}
                            {activeSection === 'personal' && (
                                <div className="bg-white rounded-2xl shadow-sm p-6">
                                    <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                                        <User className="w-6 h-6 mr-3 text-blue-600" />
                                        Personal Information
                                    </h2>

                                    {/* Profile Photo Upload */}
                                    <div className="mb-8">
                                        <label className="block text-sm font-medium text-gray-700 mb-4">
                                            Profile Photo
                                        </label>
                                        <div className="flex items-center gap-6">
                                            <div className="relative">
                                                <div className="w-32 h-32 rounded-full border-4 border-gray-100 overflow-hidden">
                                                    <img
                                                        src={profilePhotoPreview || formData.profilePhoto}
                                                        alt="Profile"
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                                <label htmlFor="profile-upload" className="absolute bottom-2 right-2 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-700">
                                                    <Camera className="w-5 h-5 text-white" />
                                                </label>
                                                <input
                                                    id="profile-upload"
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={(e) => handleImageUpload('profile', e)}
                                                    className="hidden"
                                                />
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-600 mb-2">Upload a clear profile photo</p>
                                                <p className="text-xs text-gray-500">Recommended: Square image, max 2MB</p>
                                                {formData.profilePhoto && (
                                                    <button
                                                        onClick={() => removeImage('profile')}
                                                        className="mt-2 text-sm text-red-600 hover:text-red-800 flex items-center gap-1"
                                                    >
                                                        <X size={14} />
                                                        Remove photo
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {renderInput('Full Name', 'fullName', formData.fullName, 'text', 'Enter your full name', true)}
                                        {renderInput('Email Address', 'email', formData.email, 'email', 'your@email.com', true)}
                                        {renderInput('Phone Number', 'phone', formData.phone, 'tel', '+92 300 1234567', true)}
                                        {renderInput('CNIC / National ID', 'cnic', formData.cnic, 'text', '12345-6789012-3', false)}
                                        {renderInput('Gender', 'gender', formData.gender, 'select', '', false, [
                                            { value: 'Male', label: 'Male' },
                                            { value: 'Female', label: 'Female' },
                                            { value: 'Other', label: 'Other' }
                                        ])}
                                        {renderInput('Date of Birth', 'dateOfBirth', formData.dateOfBirth, 'date', '', false)}
                                    </div>
                                </div>
                            )}

                            {/* Location Information Section */}
                            {activeSection === 'location' && (
                                <div className="bg-white rounded-2xl shadow-sm p-6">
                                    <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                                        <MapPin className="w-6 h-6 mr-3 text-purple-600" />
                                        Location Information
                                    </h2>

                                    <div className="space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            {renderInput('Country', 'country', formData.country, 'text', 'Pakistan', true)}
                                            {renderInput('City', 'city', formData.city, 'text', 'Lahore', true)}
                                        </div>

                                        {renderInput('Store Address', 'storeAddress', formData.storeAddress, 'textarea', '123 Main Street, Gulberg, Lahore', true)}

                                        <div className="mb-4">
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Operational Zones
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.operationalZones.join(', ')}
                                                onChange={(e) => handleArrayChange('operationalZones', e.target.value)}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                                placeholder="Lahore, Islamabad, Karachi, Rawalpindi"
                                            />
                                            <p className="mt-1 text-sm text-gray-500">
                                                Separate zones with commas
                                            </p>
                                        </div>

                                        <div className="p-4 bg-blue-50 rounded-xl">
                                            <div className="flex items-center gap-3 mb-2">
                                                <Globe className="w-5 h-5 text-blue-600" />
                                                <h3 className="font-medium text-blue-900">Store Location on Map</h3>
                                            </div>
                                            <p className="text-sm text-blue-700">
                                                Store address will be used to display your location on maps. Ensure accuracy for better customer experience.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Financial Information Section */}
                            {activeSection === 'financial' && (
                                <div className="bg-white rounded-2xl shadow-sm p-6">
                                    <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                                        <DollarSign className="w-6 h-6 mr-3 text-emerald-600" />
                                        Financial Information
                                    </h2>

                                    <div className="space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            {renderInput('Bank Name', 'bankName', formData.bankName, 'text', 'National Bank', true)}
                                            {renderInput('Account Holder Name', 'accountHolderName', formData.accountHolderName, 'text', 'Muhammad Ali', true)}
                                        </div>

                                        {renderInput('Account Number', 'accountNumber', formData.accountNumber, 'text', '1234-5678-9012-3456', true)}

                                        {renderInput('Payout Cycle', 'payoutCycle', formData.payoutCycle, 'select', '', false, [
                                            { value: 'Daily', label: 'Daily' },
                                            { value: 'Weekly', label: 'Weekly' },
                                            { value: 'Bi-weekly', label: 'Bi-weekly' },
                                            { value: 'Monthly', label: 'Monthly' }
                                        ])}

                                        <div className="p-4 bg-green-50 rounded-xl">
                                            <div className="flex items-center gap-3 mb-2">
                                                <Shield className="w-5 h-5 text-green-600" />
                                                <h3 className="font-medium text-green-900">Security Notice</h3>
                                            </div>
                                            <p className="text-sm text-green-700">
                                                Your financial information is encrypted and stored securely. Only the last 4 digits of your account number are visible in your public profile.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Account Information Section */}
                            {activeSection === 'account' && (
                                <div className="bg-white rounded-2xl shadow-sm p-6">
                                    <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                                        <Settings className="w-6 h-6 mr-3 text-gray-600" />
                                        Account Information
                                    </h2>

                                    <div className="space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            {renderInput('Username', 'username', formData.username, 'text', 'muhammad_ali_store', true)}
                                            <div className="mb-4">
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Seller ID (Read-only)
                                                </label>
                                                <input
                                                    type="text"
                                                    value="SELL-2022-0345"
                                                    disabled
                                                    className="w-full px-4 py-3 border border-gray-300 bg-gray-50 rounded-xl"
                                                />
                                                <p className="mt-1 text-sm text-gray-500">Your unique seller identifier</p>
                                            </div>
                                        </div>

                                        <div className="p-4 bg-amber-50 rounded-xl">
                                            <div className="flex items-center gap-3 mb-2">
                                                <Lock className="w-5 h-5 text-amber-600" />
                                                <h3 className="font-medium text-amber-900">Password Security</h3>
                                            </div>
                                            <p className="text-sm text-amber-700 mb-3">
                                                For security reasons, passwords cannot be changed from this page.
                                            </p>
                                            <button className="px-4 py-2 bg-amber-100 text-amber-800 rounded-lg text-sm font-medium hover:bg-amber-200">
                                                Change Password in Security Settings
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Notifications Section */}
                            {activeSection === 'notifications' && (
                                <div className="bg-white rounded-2xl shadow-sm p-6">
                                    <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                                        <Bell className="w-6 h-6 mr-3 text-blue-600" />
                                        Notification Preferences
                                    </h2>

                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:bg-gray-50">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                                    <Bell className="w-5 h-5 text-blue-600" />
                                                </div>
                                                <div>
                                                    <h3 className="font-medium text-gray-900">Order Notifications</h3>
                                                    <p className="text-sm text-gray-500">Receive notifications for new orders and order updates</p>
                                                </div>
                                            </div>
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={formData.orderNotifications}
                                                    onChange={(e) => handleChange('orderNotifications', e.target.checked)}
                                                    className="sr-only peer"
                                                />
                                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                                            </label>
                                        </div>

                                        <div className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:bg-gray-50">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                                                    <Mail className="w-5 h-5 text-green-600" />
                                                </div>
                                                <div>
                                                    <h3 className="font-medium text-gray-900">Email Alerts</h3>
                                                    <p className="text-sm text-gray-500">Receive important updates and announcements via email</p>
                                                </div>
                                            </div>
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={formData.emailAlerts}
                                                    onChange={(e) => handleChange('emailAlerts', e.target.checked)}
                                                    className="sr-only peer"
                                                />
                                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                                            </label>
                                        </div>

                                        <div className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:bg-gray-50">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                                                    <Settings className="w-5 h-5 text-purple-600" />
                                                </div>
                                                <div>
                                                    <h3 className="font-medium text-gray-900">System Messages</h3>
                                                    <p className="text-sm text-gray-500">Receive system messages and platform updates</p>
                                                </div>
                                            </div>
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={formData.systemMessages}
                                                    onChange={(e) => handleChange('systemMessages', e.target.checked)}
                                                    className="sr-only peer"
                                                />
                                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                                            </label>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </motion.div>

                        {/* Bottom Actions */}
                        <motion.div
                            variants={sectionVariants}
                            className="mt-8 flex flex-col sm:flex-row gap-4"
                        >
                            <button
                                onClick={handleSave}
                                disabled={!hasChanges || isSaving}
                                className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-bold transition-all ${hasChanges && !isSaving ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700' : 'bg-gray-200 text-gray-500 cursor-not-allowed'}`}
                            >
                                {isSaving ? (
                                    <>
                                        <motion.div
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                            className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                                        />
                                        Saving Changes...
                                    </>
                                ) : (
                                    <>
                                        <Save size={20} />
                                        Save All Changes
                                    </>
                                )}
                            </button>

                            <button
                                onClick={handleReset}
                                disabled={!hasChanges}
                                className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-bold border-2 transition-all ${hasChanges ? 'border-red-500 text-red-600 hover:bg-red-50' : 'border-gray-300 text-gray-400 cursor-not-allowed'}`}
                            >
                                <RotateCcw size={20} />
                                Discard Changes
                            </button>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EditStoreSellerProfile;