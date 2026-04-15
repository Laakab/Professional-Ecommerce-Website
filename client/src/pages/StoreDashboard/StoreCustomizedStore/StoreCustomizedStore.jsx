import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Palette,
    Type,
    Image as ImageIcon,
    Layout,
    Eye,
    EyeOff,
    Star,
    Tag,
    Calendar,
    Users,
    Link,
    Globe,
    Clock,
    Save,
    RotateCcw,
    Upload,
    X,
    Check,
    ChevronDown,
    ChevronUp,
    ShoppingBag,
    Grid,
    List,
    ExternalLink,
    Shield,
    Bell,
    TrendingUp,
    Package,
    Heart,
    Flame,
    Gift,
    MapPin,
    Phone,
    Mail,
    CheckCircle,
    Filter,
    ShoppingCart,
    Sparkles,
    Truck
} from 'lucide-react';
import {
    FiShoppingBag,
    FiSettings,
    FiGrid,
    FiList,
    FiLayers,
    FiShare2,
    FiFacebook,
    FiTwitter,
    FiInstagram,
    FiYoutube
} from 'react-icons/fi';
import {
    FaTshirt,
    FaPalette,
    FaFont,
    FaHashtag,
    FaRegEdit,
    FaRegStar,
    FaStarHalfAlt,
    FaFire,
    FaBolt,
    FaCrown,
    FaStar
} from 'react-icons/fa';

const CustomizedStore = () => {
    const [storeSettings, setStoreSettings] = useState({
        storeName: 'Tech Haven',
        tagline: 'Premium Electronics & Gadgets',
        logo: 'https://picsum.photos/seed/logo/150/150',
        banner: 'https://picsum.photos/seed/cover/1600/400',
        primaryColor: '#3b82f6', // blue-600
        secondaryColor: '#8b5cf6', // purple-500
        fontFamily: 'Inter',
        layout: 'grid',
        showHomepageSections: {
            events: true,
            offers: true,
            categories: true,
            featured: true,
            bestSellers: true,
            newArrivals: true
        },
        productCardStyle: 'modern',
        categoryDisplay: 'grid',
        featuredProducts: [1, 2, 3],
        showBestSellerBadge: true,
        showOfferBadge: true,
        showEventVisibility: true,
        showRatingBadge: true,
        showNewBadge: true,
        description: 'Welcome to Tech Haven - your destination for premium electronics and gadgets. We offer carefully curated collections for tech enthusiasts.',
        socialMedia: {
            facebook: 'https://facebook.com/techhaven',
            instagram: 'https://instagram.com/techhaven',
            twitter: 'https://twitter.com/techhaven'
        },
        contact: {
            email: 'contact@techhaven.com',
            phone: '+1 (555) 123-4567',
            address: 'San Francisco, CA'
        },
        seo: {
            metaTitle: 'Tech Haven | Premium Electronics & Gadgets',
            metaDescription: 'Shop premium electronics, gadgets, and tech accessories at Tech Haven. Curated collections for modern tech enthusiasts.'
        },
        isStoreOpen: true,
        storeSlug: 'tech-haven',
        isVerified: true,
        rating: 4.8,
        trustBadges: {
            securePayment: true,
            freeShipping: true,
            returns: true
        },
        events: [
            { id: 1, title: 'Flash Sale', icon: 'FaFire', color: 'from-orange-500 to-red-500', time: '02:45:33' },
            { id: 2, title: 'Mega Deals', icon: 'FaBolt', color: 'from-purple-500 to-pink-500', tag: 'Up to 70% OFF' },
            { id: 3, title: 'Premium Week', icon: 'FaCrown', color: 'from-amber-500 to-yellow-500', tag: 'Luxury Brands' }
        ],
        offers: [
            { id: 1, title: '30% OFF', description: 'On Electronics', code: 'ELECTRO30', color: 'bg-blue-100 text-blue-700' },
            { id: 2, title: 'Free Shipping', description: 'Above $50', code: 'SHIPFREE', color: 'bg-emerald-100 text-emerald-700' },
            { id: 3, title: 'Buy 1 Get 1', description: 'On Fashion', code: 'BOGOFASH', color: 'bg-rose-100 text-rose-700' },
            { id: 4, title: 'Extra 15%', description: 'First Order', code: 'WELCOME15', color: 'bg-violet-100 text-violet-700' }
        ],
        categories: [
            { id: 'electronics', name: 'Electronics', icon: '⚡', count: 42, color: 'bg-blue-500' },
            { id: 'fashion', name: 'Fashion', icon: '👕', count: 86, color: 'bg-pink-500' },
            { id: 'home', name: 'Home & Living', icon: '🏠', count: 34, color: 'bg-emerald-500' },
            { id: 'sports', name: 'Sports', icon: '⚽', count: 28, color: 'bg-orange-500' },
            { id: 'books', name: 'Books', icon: '📚', count: 57, color: 'bg-purple-500' },
            { id: 'beauty', name: 'Beauty', icon: '💄', count: 39, color: 'bg-rose-500' },
            { id: 'toys', name: 'Toys', icon: '🧸', count: 23, color: 'bg-amber-500' },
            { id: 'grocery', name: 'Grocery', icon: '🛒', count: 64, color: 'bg-green-500' }
        ],
        version: 1
    });

    const [originalSettings, setOriginalSettings] = useState({});
    const [activeTab, setActiveTab] = useState('general');
    const [previewMode, setPreviewMode] = useState('desktop');
    const [expandedSections, setExpandedSections] = useState(['general', 'appearance']);
    const [logoPreview, setLogoPreview] = useState(null);
    const [bannerPreview, setBannerPreview] = useState(null);
    const [isSaving, setIsSaving] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const fontOptions = [
        { value: 'Inter', label: 'Inter (Modern)' },
        { value: 'Roboto', label: 'Roboto (Clean)' },
        { value: 'Poppins', label: 'Poppins (Elegant)' },
        { value: 'Montserrat', label: 'Montserrat (Bold)' },
        { value: 'Open Sans', label: 'Open Sans (Readable)' }
    ];

    const layoutOptions = [
        { value: 'grid', label: 'Grid View', icon: <Grid /> },
        { value: 'list', label: 'List View', icon: <List /> }
    ];

    const cardStyleOptions = [
        { value: 'modern', label: 'Modern Cards' },
        { value: 'minimal', label: 'Minimal Cards' },
        { value: 'classic', label: 'Classic Cards' }
    ];

    const categoryDisplayOptions = [
        { value: 'grid', label: 'Grid Layout' },
        { value: 'carousel', label: 'Carousel' },
        { value: 'icon-grid', label: 'Icon Grid' }
    ];

    const eventIconOptions = [
        { value: 'FaFire', label: 'Fire (Flash Sale)', icon: <FaFire /> },
        { value: 'FaBolt', label: 'Bolt (Mega Deals)', icon: <FaBolt /> },
        { value: 'FaCrown', label: 'Crown (Premium)', icon: <FaCrown /> }
    ];

    const [loading, setLoading] = useState(true);

    const getSellerInfo = () => {
        const userStr = localStorage.getItem('user');
        let sellerId = null;
        let storeId = null;
        if (userStr) {
            const user = JSON.parse(userStr);
            sellerId = user._id || user.id;
            storeId = user.storeId || `store-${sellerId}`;
        }
        return { sellerId, storeId };
    };

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const { sellerId, storeId } = getSellerInfo();
                if (!sellerId) return;

                const response = await fetch(`/api/seller/customized?sellerId=${sellerId}&storeId=${storeId}`);
                if (response.ok) {
                    const data = await response.json();
                    if (data && Object.keys(data).length > 0) {
                        setStoreSettings(prev => ({
                            ...prev,
                            ...data,
                            showHomepageSections: { ...prev.showHomepageSections, ...(data.showHomepageSections || {}) },
                            socialMedia: { ...prev.socialMedia, ...(data.socialMedia || {}) },
                            contact: { ...prev.contact, ...(data.contact || {}) },
                            seo: { ...prev.seo, ...(data.seo || {}) },
                            trustBadges: { ...prev.trustBadges, ...(data.trustBadges || {}) },
                            events: data.events || prev.events,
                            offers: data.offers || prev.offers,
                            categories: data.categories || prev.categories
                        }));
                        setOriginalSettings(data);
                    } else {
                        setOriginalSettings(storeSettings);
                    }
                }
            } catch (error) {
                console.error("Failed to fetch customized settings:", error);
                setOriginalSettings(storeSettings);
            } finally {
                setLoading(false);
            }
        };

        fetchSettings();
    }, []);

    const hasChanges = useMemo(() => {
        return JSON.stringify(storeSettings) !== JSON.stringify(originalSettings);
    }, [storeSettings, originalSettings]);

    const handleInputChange = (path, value) => {
        const keys = path.split('.');
        setStoreSettings(prev => {
            const newSettings = { ...prev };
            let current = newSettings;

            for (let i = 0; i < keys.length - 1; i++) {
                current = current[keys[i]];
            }

            current[keys[keys.length - 1]] = value;
            return newSettings;
        });
    };

    const handleArrayChange = (arrayName, index, field, value) => {
        setStoreSettings(prev => {
            const newArray = [...prev[arrayName]];
            newArray[index] = { ...newArray[index], [field]: value };
            return { ...prev, [arrayName]: newArray };
        });
    };

    const handleAddItem = (arrayName, template) => {
        setStoreSettings(prev => ({
            ...prev,
            [arrayName]: [...prev[arrayName], { ...template, id: Date.now() }]
        }));
    };

    const handleRemoveItem = (arrayName, index) => {
        setStoreSettings(prev => ({
            ...prev,
            [arrayName]: prev[arrayName].filter((_, i) => i !== index)
        }));
    };

    const handleImageUpload = (type, e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = reader.result;
                if (type === 'logo') {
                    setLogoPreview(base64String);
                    handleInputChange('logo', base64String);
                } else {
                    setBannerPreview(base64String);
                    handleInputChange('banner', base64String);
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const removeImage = (type) => {
        if (type === 'logo') {
            setLogoPreview(null);
            handleInputChange('logo', '');
        } else {
            setBannerPreview(null);
            handleInputChange('banner', '');
        }
    };

    const toggleSection = (section) => {
        setExpandedSections(prev =>
            prev.includes(section)
                ? prev.filter(s => s !== section)
                : [...prev, section]
        );
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            const { sellerId, storeId } = getSellerInfo();
            if (!sellerId) {
                alert("Please login first");
                setIsSaving(false);
                return;
            }

            const payload = {
                ...storeSettings,
                sellerId,
                storeId
            };

            const response = await fetch('/api/seller/customized', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                const updatedSettings = await response.json();
                setStoreSettings(prev => ({ ...prev, ...updatedSettings }));
                setOriginalSettings(updatedSettings);
                setShowSuccess(true);
                setTimeout(() => setShowSuccess(false), 3000);
            } else {
                throw new Error('Failed to save settings');
            }
        } catch (error) {
            console.error("Error saving customized settings:", error);
            alert("Failed to save settings. Please try again.");
        } finally {
            setIsSaving(false);
        }
    };

    const handleReset = () => {
        setStoreSettings(JSON.parse(JSON.stringify(originalSettings)));
        setLogoPreview(null);
        setBannerPreview(null);
    };

    const renderSection = (title, icon, sectionKey, children) => (
        <motion.div
            initial={false}
            animate={{ height: 'auto' }}
            className="bg-white rounded-2xl border border-gray-200 mb-6 overflow-hidden"
        >
            <button
                onClick={() => toggleSection(sectionKey)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
                <div className="flex items-center">
                    <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mr-4">
                        {icon}
                    </div>
                    <div className="text-left">
                        <h3 className="font-bold text-gray-900 text-lg">{title}</h3>
                        <p className="text-sm text-gray-600">Customize your store {title.toLowerCase()} settings</p>
                    </div>
                </div>
                {expandedSections.includes(sectionKey) ? (
                    <ChevronUp size={20} className="text-gray-400" />
                ) : (
                    <ChevronDown size={20} className="text-gray-400" />
                )}
            </button>

            <AnimatePresence initial={false}>
                {expandedSections.includes(sectionKey) && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="px-6 pb-6"
                    >
                        {children}
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );

    const sectionVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    const EventIcon = ({ iconName }) => {
        switch (iconName) {
            case 'FaFire': return <FaFire className="w-5 h-5" />;
            case 'FaBolt': return <FaBolt className="w-5 h-5" />;
            case 'FaCrown': return <FaCrown className="w-5 h-5" />;
            default: return <FaFire className="w-5 h-5" />;
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <motion.div
                    variants={sectionVariants}
                    initial="hidden"
                    animate="visible"
                    className="mb-8"
                >
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                        <div>
                            <div className="flex items-center mb-4">
                                <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center mr-4">
                                    <Palette className="w-8 h-8 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl sm:text-4xl font-black text-gray-900">
                                        Customize Your Store
                                    </h1>
                                    <p className="text-gray-600 mt-2">
                                        Personalize your store's appearance and behavior to match your brand
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 lg:mt-0">
                            <div className="flex flex-col sm:flex-row gap-4">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={handleSave}
                                    disabled={!hasChanges || isSaving}
                                    className={`flex items-center justify-center px-6 py-3 rounded-xl font-bold transition-all ${hasChanges && !isSaving ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700' : 'bg-gray-200 text-gray-500 cursor-not-allowed'}`}
                                >
                                    {isSaving ? (
                                        <>
                                            <motion.div
                                                animate={{ rotate: 360 }}
                                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                                className="w-5 h-5 mr-3 border-2 border-white border-t-transparent rounded-full"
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
                                    className={`flex items-center justify-center px-6 py-3 rounded-xl font-bold transition-all ${hasChanges ? 'border-2 border-gray-300 text-gray-700 hover:bg-gray-50' : 'border-2 border-gray-200 text-gray-400 cursor-not-allowed'}`}
                                >
                                    <RotateCcw size={18} className="mr-2" />
                                    Reset
                                </motion.button>
                            </div>

                            <AnimatePresence>
                                {showSuccess && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="mt-4 bg-green-100 text-green-800 px-4 py-3 rounded-xl flex items-center"
                                    >
                                        <Check size={18} className="mr-2" />
                                        Store settings saved successfully!
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column - Preview */}
                    <motion.div
                        variants={sectionVariants}
                        initial="hidden"
                        animate="visible"
                        transition={{ delay: 0.1 }}
                        className="lg:col-span-2"
                    >
                        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6 mb-8">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-bold text-gray-900">Live Store Preview</h2>
                                <div className="flex items-center space-x-2 bg-gray-100 p-1 rounded-xl">
                                    <button
                                        onClick={() => setPreviewMode('desktop')}
                                        className={`px-4 py-2 rounded-lg font-medium ${previewMode === 'desktop' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600'}`}
                                    >
                                        Desktop
                                    </button>
                                    <button
                                        onClick={() => setPreviewMode('mobile')}
                                        className={`px-4 py-2 rounded-lg font-medium ${previewMode === 'mobile' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600'}`}
                                    >
                                        Mobile
                                    </button>
                                </div>
                            </div>

                            {/* Preview Container */}
                            <div className={`relative ${previewMode === 'mobile' ? 'max-w-sm mx-auto' : 'w-full'} bg-gray-50 rounded-2xl border-2 border-gray-300 overflow-hidden`}>
                                {/* Store Header Preview */}
                                <div className="relative">
                                    <div className="h-48 bg-gradient-to-r from-gray-900 to-gray-800 relative">
                                        {storeSettings.banner && (
                                            <img
                                                src={storeSettings.banner}
                                                alt="Store banner"
                                                className="w-full h-full object-cover opacity-40"
                                            />
                                        )}
                                        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-transparent" />

                                        <div className="absolute bottom-6 left-6 flex items-end">
                                            <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl border-4 border-white/20 shadow-2xl overflow-hidden">
                                                {storeSettings.logo ? (
                                                    <img
                                                        src={storeSettings.logo}
                                                        alt="Store logo"
                                                        className="w-full h-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                                                        <ShoppingBag className="w-8 h-8 text-white" />
                                                    </div>
                                                )}
                                            </div>
                                            <div className="ml-4 mb-2">
                                                <div className="flex items-center gap-2">
                                                    <h3 className="text-2xl font-bold text-white mb-1">{storeSettings.storeName}</h3>
                                                    {storeSettings.isVerified && (
                                                        <CheckCircle className="w-5 h-5 text-blue-400" />
                                                    )}
                                                </div>
                                                <p className="text-blue-200">{storeSettings.tagline}</p>
                                                <div className="flex items-center mt-2">
                                                    <div className="flex items-center bg-white/20 backdrop-blur-sm px-2 py-1 rounded-full">
                                                        {[...Array(5)].map((_, i) => (
                                                            <FaStar
                                                                key={i}
                                                                className={`w-3 h-3 ${i < Math.floor(storeSettings.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                                                            />
                                                        ))}
                                                        <span className="font-semibold ml-1 text-white">{storeSettings.rating}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Store Content Preview */}
                                <div className="p-6">
                                    {/* Events Preview */}
                                    {storeSettings.showHomepageSections.events && storeSettings.events.length > 0 && (
                                        <div className="mb-6">
                                            <h4 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
                                                <Flame className="w-5 h-5 mr-2 text-orange-500" />
                                                Live Events
                                            </h4>
                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                                {storeSettings.events.slice(0, 3).map((event, index) => (
                                                    <div
                                                        key={index}
                                                        className={`bg-gradient-to-r ${event.color} rounded-xl p-4 text-white`}
                                                    >
                                                        <div className="flex items-center justify-between">
                                                            <EventIcon iconName={event.icon} />
                                                            {event.tag && (
                                                                <span className="px-2 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-bold">
                                                                    {event.tag}
                                                                </span>
                                                            )}
                                                        </div>
                                                        <h5 className="font-bold mt-2 mb-1">{event.title}</h5>
                                                        {event.time && (
                                                            <div className="flex items-center text-xs opacity-90">
                                                                <Clock className="w-3 h-3 mr-1" />
                                                                Ends in: {event.time}
                                                            </div>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Offers Preview */}
                                    {storeSettings.showHomepageSections.offers && storeSettings.offers.length > 0 && (
                                        <div className="mb-6">
                                            <h4 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
                                                <Gift className="w-5 h-5 mr-2 text-emerald-500" />
                                                Special Offers
                                            </h4>
                                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                                {storeSettings.offers.slice(0, 4).map((offer, index) => (
                                                    <div
                                                        key={index}
                                                        className={`${offer.color} rounded-xl p-3 shadow-sm`}
                                                    >
                                                        <h5 className="text-lg font-bold">{offer.title}</h5>
                                                        <p className="text-sm opacity-90">{offer.description}</p>
                                                        <p className="text-xs font-mono mt-1">{offer.code}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Categories Preview */}
                                    {storeSettings.showHomepageSections.categories && (
                                        <div className="mb-6">
                                            <h4 className="text-lg font-bold text-gray-900 mb-3">Shop by Category</h4>
                                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                                {storeSettings.categories.slice(0, 4).map((category, index) => (
                                                    <div
                                                        key={index}
                                                        className="p-3 rounded-xl border border-gray-200 bg-white text-center"
                                                    >
                                                        <div className={`w-10 h-10 ${category.color} rounded-full flex items-center justify-center text-white text-lg mx-auto mb-2`}>
                                                            {category.icon}
                                                        </div>
                                                        <span className="font-medium text-gray-900">{category.name}</span>
                                                        <span className="text-sm text-gray-500 block">{category.count} items</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="mt-6 text-sm text-gray-600">
                                <p className="flex items-center">
                                    <Clock size={16} className="mr-2" />
                                    Preview updates in real-time as you make changes
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column - Customization Controls */}
                    <motion.div
                        variants={sectionVariants}
                        initial="hidden"
                        animate="visible"
                        transition={{ delay: 0.2 }}
                        className="space-y-6"
                    >
                        {/* General Settings */}
                        {renderSection(
                            'General Settings',
                            <FiSettings size={20} />,
                            'general',
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Store Name
                                    </label>
                                    <input
                                        type="text"
                                        value={storeSettings.storeName}
                                        onChange={(e) => handleInputChange('storeName', e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Tagline / Slogan
                                    </label>
                                    <input
                                        type="text"
                                        value={storeSettings.tagline}
                                        onChange={(e) => handleInputChange('tagline', e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="Describe your store in one line"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Store Description
                                    </label>
                                    <textarea
                                        value={storeSettings.description}
                                        onChange={(e) => handleInputChange('description', e.target.value)}
                                        rows="3"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Store Rating
                                        </label>
                                        <input
                                            type="number"
                                            min="0"
                                            max="5"
                                            step="0.1"
                                            value={storeSettings.rating}
                                            onChange={(e) => handleInputChange('rating', parseFloat(e.target.value))}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="flex items-center h-full">
                                            <input
                                                type="checkbox"
                                                checked={storeSettings.isVerified}
                                                onChange={(e) => handleInputChange('isVerified', e.target.checked)}
                                                className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                                            />
                                            <span className="ml-3 text-gray-700 font-medium">Verified Store</span>
                                        </label>
                                    </div>
                                </div>

                                <div>
                                    <label className="flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={storeSettings.isStoreOpen}
                                            onChange={(e) => handleInputChange('isStoreOpen', e.target.checked)}
                                            className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                                        />
                                        <span className="ml-3 text-gray-700 font-medium">Store is Open</span>
                                    </label>
                                </div>
                            </div>
                        )}

                        {/* Appearance */}
                        {renderSection(
                            'Appearance',
                            <Palette size={20} />,
                            'appearance',
                            <div className="space-y-6">
                                {/* Logo Upload */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Store Logo
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="file"
                                            id="logo-upload"
                                            accept="image/*"
                                            onChange={(e) => handleImageUpload('logo', e)}
                                            className="hidden"
                                        />
                                        <motion.div
                                            whileHover={{ scale: 1.02 }}
                                            className={`border-2 ${storeSettings.logo ? 'border-green-500' : 'border-dashed border-gray-300'} rounded-xl p-6 text-center cursor-pointer transition-colors hover:border-blue-400`}
                                            onClick={() => document.getElementById('logo-upload').click()}
                                        >
                                            {storeSettings.logo ? (
                                                <div className="relative">
                                                    <img
                                                        src={storeSettings.logo}
                                                        alt="Logo preview"
                                                        className="w-32 h-32 mx-auto object-cover rounded-lg"
                                                    />
                                                    <motion.button
                                                        type="button"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            removeImage('logo');
                                                        }}
                                                        className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600"
                                                        whileHover={{ scale: 1.1 }}
                                                        whileTap={{ scale: 0.9 }}
                                                    >
                                                        <X size={16} />
                                                    </motion.button>
                                                </div>
                                            ) : (
                                                <div>
                                                    <Upload className="w-12 h-12 mx-auto text-gray-400 mb-3" />
                                                    <p className="text-gray-600">Click to upload logo</p>
                                                    <p className="text-sm text-gray-500">Recommended: 150x150px</p>
                                                </div>
                                            )}
                                        </motion.div>
                                    </div>
                                </div>

                                {/* Banner Upload */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Store Banner
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="file"
                                            id="banner-upload"
                                            accept="image/*"
                                            onChange={(e) => handleImageUpload('banner', e)}
                                            className="hidden"
                                        />
                                        <motion.div
                                            whileHover={{ scale: 1.02 }}
                                            className={`border-2 ${storeSettings.banner ? 'border-green-500' : 'border-dashed border-gray-300'} rounded-xl p-6 text-center cursor-pointer transition-colors hover:border-blue-400`}
                                            onClick={() => document.getElementById('banner-upload').click()}
                                        >
                                            {storeSettings.banner ? (
                                                <div className="relative">
                                                    <img
                                                        src={storeSettings.banner}
                                                        alt="Banner preview"
                                                        className="w-full h-32 object-cover rounded-lg"
                                                    />
                                                    <motion.button
                                                        type="button"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            removeImage('banner');
                                                        }}
                                                        className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600"
                                                        whileHover={{ scale: 1.1 }}
                                                        whileTap={{ scale: 0.9 }}
                                                    >
                                                        <X size={16} />
                                                    </motion.button>
                                                </div>
                                            ) : (
                                                <div>
                                                    <Upload className="w-12 h-12 mx-auto text-gray-400 mb-3" />
                                                    <p className="text-gray-600">Click to upload banner</p>
                                                    <p className="text-sm text-gray-500">Recommended: 1600x400px</p>
                                                </div>
                                            )}
                                        </motion.div>
                                    </div>
                                </div>

                                {/* Colors */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Primary Color
                                        </label>
                                        <div className="flex items-center space-x-4">
                                            <input
                                                type="color"
                                                value={storeSettings.primaryColor}
                                                onChange={(e) => handleInputChange('primaryColor', e.target.value)}
                                                className="w-12 h-12 rounded-lg cursor-pointer border border-gray-300"
                                            />
                                            <span className="text-sm font-medium text-gray-900">
                                                {storeSettings.primaryColor.toUpperCase()}
                                            </span>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Secondary Color
                                        </label>
                                        <div className="flex items-center space-x-4">
                                            <input
                                                type="color"
                                                value={storeSettings.secondaryColor}
                                                onChange={(e) => handleInputChange('secondaryColor', e.target.value)}
                                                className="w-12 h-12 rounded-lg cursor-pointer border border-gray-300"
                                            />
                                            <span className="text-sm font-medium text-gray-900">
                                                {storeSettings.secondaryColor.toUpperCase()}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Font */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Font Family
                                    </label>
                                    <select
                                        value={storeSettings.fontFamily}
                                        onChange={(e) => handleInputChange('fontFamily', e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        style={{ fontFamily: storeSettings.fontFamily }}
                                    >
                                        {fontOptions.map(font => (
                                            <option key={font.value} value={font.value} style={{ fontFamily: font.value }}>
                                                {font.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        )}

                        {/* Layout & Display */}
                        {renderSection(
                            'Layout & Display',
                            <Layout size={20} />,
                            'layout',
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Product Layout
                                    </label>
                                    <div className="grid grid-cols-2 gap-3">
                                        {layoutOptions.map(option => (
                                            <motion.button
                                                key={option.value}
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                onClick={() => handleInputChange('layout', option.value)}
                                                className={`p-4 rounded-xl border-2 ${storeSettings.layout === option.value ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-200 hover:border-gray-300'}`}
                                            >
                                                <div className="flex flex-col items-center">
                                                    <div className="mb-2">{option.icon}</div>
                                                    <span className="text-sm font-medium">{option.label}</span>
                                                </div>
                                            </motion.button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Product Card Style
                                    </label>
                                    <select
                                        value={storeSettings.productCardStyle}
                                        onChange={(e) => handleInputChange('productCardStyle', e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        {cardStyleOptions.map(style => (
                                            <option key={style.value} value={style.value}>
                                                {style.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Category Display
                                    </label>
                                    <select
                                        value={storeSettings.categoryDisplay}
                                        onChange={(e) => handleInputChange('categoryDisplay', e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        {categoryDisplayOptions.map(option => (
                                            <option key={option.value} value={option.value}>
                                                {option.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        )}

                        {/* Sections Visibility */}
                        {renderSection(
                            'Sections Visibility',
                            <Eye size={20} />,
                            'sections',
                            <div className="space-y-4">
                                {Object.entries(storeSettings.showHomepageSections).map(([key, value]) => (
                                    <label key={key} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                                        <div className="flex items-center">
                                            <input
                                                type="checkbox"
                                                checked={value}
                                                onChange={(e) => handleInputChange(`showHomepageSections.${key}`, e.target.checked)}
                                                className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                                            />
                                            <span className="ml-3 text-gray-700 font-medium capitalize">
                                                {key.replace(/([A-Z])/g, ' $1')}
                                            </span>
                                        </div>
                                        {value ? <Eye size={18} className="text-green-500" /> : <EyeOff size={18} className="text-gray-400" />}
                                    </label>
                                ))}
                            </div>
                        )}

                        {/* Badges & Features */}
                        {renderSection(
                            'Badges & Features',
                            <Tag size={20} />,
                            'badges',
                            <div className="space-y-4">
                                <label className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                                    <div className="flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={storeSettings.showBestSellerBadge}
                                            onChange={(e) => handleInputChange('showBestSellerBadge', e.target.checked)}
                                            className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                                        />
                                        <span className="ml-3 text-gray-700 font-medium">Best Seller Badge</span>
                                    </div>
                                    {storeSettings.showBestSellerBadge && <TrendingUp size={18} className="text-yellow-500" />}
                                </label>

                                <label className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                                    <div className="flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={storeSettings.showOfferBadge}
                                            onChange={(e) => handleInputChange('showOfferBadge', e.target.checked)}
                                            className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                                        />
                                        <span className="ml-3 text-gray-700 font-medium">Offer/Discount Badge</span>
                                    </div>
                                    {storeSettings.showOfferBadge && <Tag size={18} className="text-red-500" />}
                                </label>

                                <label className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                                    <div className="flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={storeSettings.showRatingBadge}
                                            onChange={(e) => handleInputChange('showRatingBadge', e.target.checked)}
                                            className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                                        />
                                        <span className="ml-3 text-gray-700 font-medium">Rating Badge</span>
                                    </div>
                                    {storeSettings.showRatingBadge && <Star size={18} className="text-amber-500" />}
                                </label>

                                <label className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                                    <div className="flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={storeSettings.showNewBadge}
                                            onChange={(e) => handleInputChange('showNewBadge', e.target.checked)}
                                            className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                                        />
                                        <span className="ml-3 text-gray-700 font-medium">New Product Badge</span>
                                    </div>
                                    {storeSettings.showNewBadge && <Sparkles size={18} className="text-emerald-500" />}
                                </label>

                                <div className="mt-4 pt-4 border-t border-gray-200">
                                    <h4 className="font-medium text-gray-900 mb-3">Trust Badges</h4>
                                    <div className="space-y-3">
                                        <label className="flex items-center">
                                            <input
                                                type="checkbox"
                                                checked={storeSettings.trustBadges.securePayment}
                                                onChange={(e) => handleInputChange('trustBadges.securePayment', e.target.checked)}
                                                className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                                            />
                                            <Shield className="w-4 h-4 text-blue-500 ml-3 mr-2" />
                                            <span className="text-gray-700">Secure Payment</span>
                                        </label>
                                        <label className="flex items-center">
                                            <input
                                                type="checkbox"
                                                checked={storeSettings.trustBadges.freeShipping}
                                                onChange={(e) => handleInputChange('trustBadges.freeShipping', e.target.checked)}
                                                className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                                            />
                                            <Truck className="w-4 h-4 text-blue-500 ml-3 mr-2" />
                                            <span className="text-gray-700">Free Shipping Over $50</span>
                                        </label>
                                        <label className="flex items-center">
                                            <input
                                                type="checkbox"
                                                checked={storeSettings.trustBadges.returns}
                                                onChange={(e) => handleInputChange('trustBadges.returns', e.target.checked)}
                                                className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                                            />
                                            <Sparkles className="w-4 h-4 text-blue-500 ml-3 mr-2" />
                                            <span className="text-gray-700">30-Day Returns</span>
                                        </label>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Events Management */}
                        {renderSection(
                            'Live Events',
                            <Flame size={20} />,
                            'events',
                            <div className="space-y-4">
                                <div className="flex items-center justify-between mb-4">
                                    <h4 className="font-medium text-gray-900">Manage Live Events</h4>
                                    <button
                                        onClick={() => handleAddItem('events', {
                                            title: 'New Event',
                                            icon: 'FaFire',
                                            color: 'from-blue-500 to-purple-500',
                                            tag: 'Special Offer'
                                        })}
                                        className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-200"
                                    >
                                        + Add Event
                                    </button>
                                </div>
                                {storeSettings.events.map((event, index) => (
                                    <div key={index} className="border border-gray-200 rounded-lg p-4 space-y-3">
                                        <div className="flex items-center justify-between">
                                            <h5 className="font-medium text-gray-900">Event #{index + 1}</h5>
                                            <button
                                                onClick={() => handleRemoveItem('events', index)}
                                                className="text-red-500 hover:text-red-700"
                                            >
                                                <X size={16} />
                                            </button>
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-700 mb-1">Title</label>
                                            <input
                                                type="text"
                                                value={event.title}
                                                onChange={(e) => handleArrayChange('events', index, 'title', e.target.value)}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-700 mb-1">Icon</label>
                                            <select
                                                value={event.icon}
                                                onChange={(e) => handleArrayChange('events', index, 'icon', e.target.value)}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                                            >
                                                {eventIconOptions.map(option => (
                                                    <option key={option.value} value={option.value}>
                                                        {option.label}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-700 mb-1">Color Gradient</label>
                                            <input
                                                type="text"
                                                value={event.color}
                                                onChange={(e) => handleArrayChange('events', index, 'color', e.target.value)}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                                                placeholder="from-color-500 to-color-500"
                                            />
                                        </div>
                                        <div className="grid grid-cols-2 gap-3">
                                            <div>
                                                <label className="block text-sm text-gray-700 mb-1">Tag (Optional)</label>
                                                <input
                                                    type="text"
                                                    value={event.tag || ''}
                                                    onChange={(e) => handleArrayChange('events', index, 'tag', e.target.value)}
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                                                    placeholder="e.g., Up to 70% OFF"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm text-gray-700 mb-1">Timer (Optional)</label>
                                                <input
                                                    type="text"
                                                    value={event.time || ''}
                                                    onChange={(e) => handleArrayChange('events', index, 'time', e.target.value)}
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                                                    placeholder="HH:MM:SS"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Offers Management */}
                        {renderSection(
                            'Special Offers',
                            <Gift size={20} />,
                            'offers',
                            <div className="space-y-4">
                                <div className="flex items-center justify-between mb-4">
                                    <h4 className="font-medium text-gray-900">Manage Special Offers</h4>
                                    <button
                                        onClick={() => handleAddItem('offers', {
                                            title: 'New Offer',
                                            description: 'Special Deal',
                                            code: 'CODE123',
                                            color: 'bg-blue-100 text-blue-700'
                                        })}
                                        className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-lg text-sm font-medium hover:bg-emerald-200"
                                    >
                                        + Add Offer
                                    </button>
                                </div>
                                {storeSettings.offers.map((offer, index) => (
                                    <div key={index} className="border border-gray-200 rounded-lg p-4 space-y-3">
                                        <div className="flex items-center justify-between">
                                            <h5 className="font-medium text-gray-900">Offer #{index + 1}</h5>
                                            <button
                                                onClick={() => handleRemoveItem('offers', index)}
                                                className="text-red-500 hover:text-red-700"
                                            >
                                                <X size={16} />
                                            </button>
                                        </div>
                                        <div className="grid grid-cols-2 gap-3">
                                            <div>
                                                <label className="block text-sm text-gray-700 mb-1">Title</label>
                                                <input
                                                    type="text"
                                                    value={offer.title}
                                                    onChange={(e) => handleArrayChange('offers', index, 'title', e.target.value)}
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm text-gray-700 mb-1">Description</label>
                                                <input
                                                    type="text"
                                                    value={offer.description}
                                                    onChange={(e) => handleArrayChange('offers', index, 'description', e.target.value)}
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-700 mb-1">Promo Code</label>
                                            <input
                                                type="text"
                                                value={offer.code}
                                                onChange={(e) => handleArrayChange('offers', index, 'code', e.target.value)}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg font-mono"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-700 mb-1">Color Theme</label>
                                            <input
                                                type="text"
                                                value={offer.color}
                                                onChange={(e) => handleArrayChange('offers', index, 'color', e.target.value)}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                                                placeholder="bg-color-100 text-color-700"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Contact & Social */}
                        {renderSection(
                            'Contact & Social',
                            <Users size={20} />,
                            'contact',
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Contact Email
                                    </label>
                                    <input
                                        type="email"
                                        value={storeSettings.contact.email}
                                        onChange={(e) => handleInputChange('contact.email', e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Contact Phone
                                    </label>
                                    <input
                                        type="tel"
                                        value={storeSettings.contact.phone}
                                        onChange={(e) => handleInputChange('contact.phone', e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Store Location
                                    </label>
                                    <input
                                        type="text"
                                        value={storeSettings.contact.address}
                                        onChange={(e) => handleInputChange('contact.address', e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    />
                                </div>

                                <div>
                                    <h4 className="font-medium text-gray-900 mb-3">Social Media Links</h4>
                                    <div className="space-y-3">
                                        <div className="flex items-center">
                                            <FiFacebook className="text-blue-600 mr-3" />
                                            <input
                                                type="text"
                                                value={storeSettings.socialMedia.facebook}
                                                onChange={(e) => handleInputChange('socialMedia.facebook', e.target.value)}
                                                placeholder="Facebook URL"
                                                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                            />
                                        </div>
                                        <div className="flex items-center">
                                            <FiInstagram className="text-pink-600 mr-3" />
                                            <input
                                                type="text"
                                                value={storeSettings.socialMedia.instagram}
                                                onChange={(e) => handleInputChange('socialMedia.instagram', e.target.value)}
                                                placeholder="Instagram URL"
                                                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                            />
                                        </div>
                                        <div className="flex items-center">
                                            <FiTwitter className="text-blue-400 mr-3" />
                                            <input
                                                type="text"
                                                value={storeSettings.socialMedia.twitter}
                                                onChange={(e) => handleInputChange('socialMedia.twitter', e.target.value)}
                                                placeholder="Twitter URL"
                                                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* SEO Settings */}
                        {renderSection(
                            'SEO Settings',
                            <Globe size={20} />,
                            'seo',
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Meta Title
                                    </label>
                                    <input
                                        type="text"
                                        value={storeSettings.seo.metaTitle}
                                        onChange={(e) => handleInputChange('seo.metaTitle', e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="Title shown in search results"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Meta Description
                                    </label>
                                    <textarea
                                        value={storeSettings.seo.metaDescription}
                                        onChange={(e) => handleInputChange('seo.metaDescription', e.target.value)}
                                        rows="3"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="Brief description for search engines"
                                    />
                                </div>
                            </div>
                        )}
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default CustomizedStore;