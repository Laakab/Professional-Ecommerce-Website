import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useOutletContext } from 'react-router-dom';
import {
    Settings,
    Palette,
    LayoutDashboard,
    Bell,
    Zap,
    Eye,
    EyeOff,
    Save,
    RefreshCw,
    Sun,
    Moon,
    Monitor,
    Sidebar,
    Maximize2,
    Minimize2,
    BarChart3,
    Package,
    Users,
    TrendingUp,
    Clock,
    AlertCircle,
    CheckCircle,
    ChevronRight,
    X,
    Info
} from 'lucide-react';
import {
    FaBell,
    FaChartLine,
    FaBoxOpen,
    FaUserFriends,
    FaCog,
    FaShieldAlt
} from 'react-icons/fa';

const SettingStoreDashboard = () => {
    const { fetchSettings } = useOutletContext() || {};
    const [settings, setSettings] = useState({
        // Appearance & Theme
        themeMode: 'light',
        syncSystemTheme: false,
        accentColor: 'blue',
        fontSize: 'medium',

        // Layout & Navigation
        sidebarCollapsed: false,
        sidebarDefault: 'expanded',
        layoutMode: 'comfortable',
        stickyHeader: true,

        // Dashboard Widgets
        enabledWidgets: {
            ordersSummary: true,
            salesAnalytics: true,
            stockOverview: true,
            customerActivity: true,
            revenueChart: true,
            topProducts: true
        },

        // Notifications & Alerts
        notifications: {
            newOrders: true,
            lowStock: true,
            customerMessages: true,
            emailNotifications: true,
            systemAlerts: true,
            orderUpdates: true
        },

        // Operational Preferences
        defaultOrderView: 'all',
        autoRefreshData: true,
        lowStockThreshold: 10,
        autoUpdateDelivery: true,

        // Performance & Accessibility
        animationsEnabled: true,
        reducedMotion: false,
        refreshInterval: 300
    });

    const [saving, setSaving] = useState(false);
    const [showSaveSuccess, setShowSaveSuccess] = useState(false);
    const [activeSection, setActiveSection] = useState('appearance');

    const accentColors = [
        { id: 'blue', name: 'Blue', value: '#3B82F6' },
        { id: 'purple', name: 'Purple', value: '#8B5CF6' },
        { id: 'green', name: 'Green', value: '#10B981' },
        { id: 'red', name: 'Red', value: '#EF4444' },
        { id: 'amber', name: 'Amber', value: '#F59E0B' },
        { id: 'indigo', name: 'Indigo', value: '#6366F1' }
    ];

    const fontSizes = [
        { id: 'small', name: 'Small', description: 'Compact text' },
        { id: 'medium', name: 'Medium', description: 'Default size' },
        { id: 'large', name: 'Large', description: 'Enhanced readability' }
    ];

    const layoutModes = [
        { id: 'comfortable', name: 'Comfortable', description: 'Default spacing' },
        { id: 'compact', name: 'Compact', description: 'More content visible' }
    ];

    const refreshIntervals = [
        { value: 60, label: '1 minute' },
        { value: 300, label: '5 minutes' },
        { value: 600, label: '10 minutes' },
        { value: 1800, label: '30 minutes' },
        { value: 3600, label: '1 hour' }
    ];

    const widgets = [
        { id: 'ordersSummary', name: 'Orders Summary', icon: Package, description: 'Recent orders overview' },
        { id: 'salesAnalytics', name: 'Sales Analytics', icon: TrendingUp, description: 'Revenue and sales charts' },
        { id: 'stockOverview', name: 'Stock Overview', icon: FaBoxOpen, description: 'Inventory levels and alerts' },
        { id: 'customerActivity', name: 'Customer Activity', icon: Users, description: 'Recent customer interactions' },
        { id: 'revenueChart', name: 'Revenue Chart', icon: BarChart3, description: 'Revenue trends and forecasts' },
        { id: 'topProducts', name: 'Top Products', icon: Package, description: 'Best selling products' }
    ];

    const handleSettingChange = (category, key, value) => {
        setSettings(prev => ({
            ...prev,
            [category]: typeof prev[category] === 'object'
                ? { ...prev[category], [key]: value }
                : value
        }));
    };

    const handleWidgetToggle = (widgetId) => {
        setSettings(prev => ({
            ...prev,
            enabledWidgets: {
                ...prev.enabledWidgets,
                [widgetId]: !prev.enabledWidgets[widgetId]
            }
        }));
    };

    const handleNotificationToggle = (notificationId) => {
        setSettings(prev => ({
            ...prev,
            notifications: {
                ...prev.notifications,
                [notificationId]: !prev.notifications[notificationId]
            }
        }));
    };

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

    React.useEffect(() => {
        const fetchSettings = async () => {
            try {
                const { sellerId, storeId } = getSellerInfo();
                if (!sellerId) return;

                const response = await fetch(`/api/seller/settings?sellerId=${sellerId}&storeId=${storeId}`);
                if (response.ok) {
                    const data = await response.json();
                    if (data && Object.keys(data).length > 0) {
                        // Merge fetched settings with default structure to ensure all keys exist
                        // This handles cases where new settings might have been added to the frontend
                        // but don't exist in the DB yet.
                        setSettings(prev => ({
                            ...prev,
                            ...data,
                            // Ensure nested objects are merged correctly if they exist in data
                            enabledWidgets: { ...prev.enabledWidgets, ...(data.enabledWidgets || {}) },
                            notifications: { ...prev.notifications, ...(data.notifications || {}) }
                        }));
                    }
                }
            } catch (error) {
                console.error("Failed to fetch settings:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchSettings();
    }, []);

    const handleSaveSettings = async () => {
        setSaving(true);
        try {
            const { sellerId, storeId } = getSellerInfo();
            if (!sellerId) {
                alert("Please login first");
                setSaving(false);
                return;
            }

            const payload = {
                ...settings,
                sellerId,
                storeId
            };

            const response = await fetch('/api/seller/settings', {
                method: 'POST', // Using POST for upsert logic in controller
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                setShowSaveSuccess(true);
                setTimeout(() => setShowSaveSuccess(false), 3000);
                if (fetchSettings) {
                    fetchSettings();
                }
            } else {
                throw new Error('Failed to save settings');
            }
        } catch (error) {
            console.error("Error saving settings:", error);
            alert("Failed to save settings. Please try again.");
        } finally {
            setSaving(false);
        }
    };

    const handleResetToDefaults = () => {
        if (window.confirm("Are you sure you want to reset all settings to default? Unsaved changes will be lost.")) {
            setSettings({
                themeMode: 'light',
                syncSystemTheme: false,
                accentColor: 'blue',
                fontSize: 'medium',
                sidebarCollapsed: false,
                sidebarDefault: 'expanded',
                layoutMode: 'comfortable',
                stickyHeader: true,
                enabledWidgets: {
                    ordersSummary: true,
                    salesAnalytics: true,
                    stockOverview: true,
                    customerActivity: true,
                    revenueChart: true,
                    topProducts: true
                },
                notifications: {
                    newOrders: true,
                    lowStock: true,
                    customerMessages: true,
                    emailNotifications: true,
                    systemAlerts: true,
                    orderUpdates: true
                },
                defaultOrderView: 'all',
                autoRefreshData: true,
                lowStockThreshold: 10,
                autoUpdateDelivery: true,
                animationsEnabled: true,
                reducedMotion: false,
                refreshInterval: 300
            });
        }
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.05
            }
        }
    };

    const itemVariants = {
        hidden: { y: 10, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1
        }
    };

    const sections = [
        { id: 'appearance', label: 'Appearance & Theme', icon: Palette },
        { id: 'layout', label: 'Layout & Navigation', icon: LayoutDashboard },
        { id: 'widgets', label: 'Dashboard Widgets', icon: BarChart3 },
        { id: 'notifications', label: 'Notifications', icon: Bell },
        { id: 'operations', label: 'Operations', icon: Zap },
        { id: 'performance', label: 'Performance', icon: FaCog }
    ];

    const renderActiveSection = () => {
        switch (activeSection) {
            case 'appearance':
                return (
                    <motion.div variants={itemVariants} className="space-y-6">
                        <div className="bg-white rounded-xl shadow-sm p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                <Palette className="w-5 h-5 text-blue-600" />
                                Theme Settings
                            </h3>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-medium text-gray-900">Theme Mode</p>
                                        <p className="text-sm text-gray-500">Choose your preferred theme</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => handleSettingChange('themeMode', null, 'light')}
                                            className={`flex items-center gap-2 px-4 py-2 rounded-lg ${settings.themeMode === 'light' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
                                        >
                                            <Sun className="w-4 h-4" />
                                            Light
                                        </button>
                                        <button
                                            onClick={() => handleSettingChange('themeMode', null, 'dark')}
                                            className={`flex items-center gap-2 px-4 py-2 rounded-lg ${settings.themeMode === 'dark' ? 'bg-gray-800 text-gray-100' : 'bg-gray-100 text-gray-700'}`}
                                        >
                                            <Moon className="w-4 h-4" />
                                            Dark
                                        </button>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-medium text-gray-900">Sync with System Theme</p>
                                        <p className="text-sm text-gray-500">Automatically adjust based on system preferences</p>
                                    </div>
                                    <button
                                        onClick={() => handleSettingChange('syncSystemTheme', null, !settings.syncSystemTheme)}
                                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings.syncSystemTheme ? 'bg-blue-600' : 'bg-gray-300'}`}
                                    >
                                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings.syncSystemTheme ? 'translate-x-6' : 'translate-x-1'}`} />
                                    </button>
                                </div>

                                <div>
                                    <p className="font-medium text-gray-900 mb-3">Accent Color</p>
                                    <p className="text-sm text-gray-500 mb-4">Choose your dashboard accent color</p>
                                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                                        {accentColors.map(color => (
                                            <button
                                                key={color.id}
                                                onClick={() => handleSettingChange('accentColor', null, color.id)}
                                                className={`flex flex-col items-center p-3 rounded-lg ${settings.accentColor === color.id ? 'ring-2 ring-offset-2' : ''}`}
                                                style={{
                                                    backgroundColor: settings.accentColor === color.id ? `${color.value}20` : 'transparent',
                                                    border: settings.accentColor === color.id ? 'none' : '1px solid #e5e7eb',
                                                    ringColor: color.value
                                                }}
                                            >
                                                <div
                                                    className="w-8 h-8 rounded-full mb-2"
                                                    style={{ backgroundColor: color.value }}
                                                />
                                                <span className="text-sm font-medium">{color.name}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <p className="font-medium text-gray-900 mb-3">Font Size</p>
                                    <p className="text-sm text-gray-500 mb-4">Adjust text size for better readability</p>
                                    <div className="grid grid-cols-3 gap-3">
                                        {fontSizes.map(size => (
                                            <button
                                                key={size.id}
                                                onClick={() => handleSettingChange('fontSize', null, size.id)}
                                                className={`p-4 rounded-lg text-center ${settings.fontSize === size.id ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
                                            >
                                                <p className="font-medium">{size.name}</p>
                                                <p className="text-xs mt-1">{size.description}</p>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                );

            case 'layout':
                return (
                    <motion.div variants={itemVariants} className="space-y-6">
                        <div className="bg-white rounded-xl shadow-sm p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                <LayoutDashboard className="w-5 h-5 text-purple-600" />
                                Layout Preferences
                            </h3>

                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-medium text-gray-900">Sidebar Default State</p>
                                        <p className="text-sm text-gray-500">Choose how sidebar appears when dashboard loads</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => handleSettingChange('sidebarDefault', null, 'expanded')}
                                            className={`flex items-center gap-2 px-4 py-2 rounded-lg ${settings.sidebarDefault === 'expanded' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-700'}`}
                                        >
                                            <Maximize2 className="w-4 h-4" />
                                            Expanded
                                        </button>
                                        <button
                                            onClick={() => handleSettingChange('sidebarDefault', null, 'collapsed')}
                                            className={`flex items-center gap-2 px-4 py-2 rounded-lg ${settings.sidebarDefault === 'collapsed' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-700'}`}
                                        >
                                            <Minimize2 className="w-4 h-4" />
                                            Collapsed
                                        </button>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-medium text-gray-900">Layout Density</p>
                                        <p className="text-sm text-gray-500">Choose between comfortable or compact layout</p>
                                    </div>
                                    <div className="flex gap-2">
                                        {layoutModes.map(mode => (
                                            <button
                                                key={mode.id}
                                                onClick={() => handleSettingChange('layoutMode', null, mode.id)}
                                                className={`flex items-center gap-2 px-4 py-2 rounded-lg ${settings.layoutMode === mode.id ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-700'}`}
                                            >
                                                {mode.name}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-medium text-gray-900">Sticky Header</p>
                                        <p className="text-sm text-gray-500">Keep header visible while scrolling</p>
                                    </div>
                                    <button
                                        onClick={() => handleSettingChange('stickyHeader', null, !settings.stickyHeader)}
                                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings.stickyHeader ? 'bg-purple-600' : 'bg-gray-300'}`}
                                    >
                                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings.stickyHeader ? 'translate-x-6' : 'translate-x-1'}`} />
                                    </button>
                                </div>

                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <Sidebar className="w-5 h-5 text-gray-500" />
                                        <div>
                                            <p className="font-medium text-gray-900">Layout Preview</p>
                                            <p className="text-sm text-gray-500">Current layout configuration preview</p>
                                        </div>
                                    </div>
                                    <div className="mt-4 h-32 bg-white border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                                        <div className="text-center">
                                            <LayoutDashboard className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                                            <p className="text-gray-500">Layout preview area</p>
                                            <p className="text-sm text-gray-400">Shows current layout settings</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                );

            case 'widgets':
                return (
                    <motion.div variants={itemVariants} className="space-y-6">
                        <div className="bg-white rounded-xl shadow-sm p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
                                <BarChart3 className="w-5 h-5 text-green-600" />
                                Dashboard Widgets
                            </h3>

                            <div className="mb-6">
                                <p className="text-gray-600 mb-4">Select which widgets appear on your dashboard. Disabled widgets won't be visible.</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {widgets.map(widget => {
                                    const Icon = widget.icon;
                                    const isEnabled = settings.enabledWidgets[widget.id];

                                    return (
                                        <motion.div
                                            key={widget.id}
                                            whileHover={{ y: -2 }}
                                            className={`p-4 rounded-xl border-2 transition-all ${isEnabled ? 'border-green-200 bg-green-50' : 'border-gray-200 bg-gray-50'}`}
                                        >
                                            <div className="flex items-center justify-between mb-3">
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isEnabled ? 'bg-green-100' : 'bg-gray-200'}`}>
                                                        <Icon className={`w-5 h-5 ${isEnabled ? 'text-green-600' : 'text-gray-500'}`} />
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold text-gray-900">{widget.name}</p>
                                                        <p className="text-sm text-gray-500">{widget.description}</p>
                                                    </div>
                                                </div>
                                                <button
                                                    onClick={() => handleWidgetToggle(widget.id)}
                                                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${isEnabled ? 'bg-green-600' : 'bg-gray-300'}`}
                                                >
                                                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isEnabled ? 'translate-x-6' : 'translate-x-1'}`} />
                                                </button>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>

                            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                                <div className="flex items-center gap-3">
                                    <Info className="w-5 h-5 text-blue-600" />
                                    <p className="text-sm text-blue-700">
                                        Widget arrangement can be customized by dragging and dropping on the main dashboard.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                );

            case 'notifications':
                return (
                    <motion.div variants={itemVariants} className="space-y-6">
                        <div className="bg-white rounded-xl shadow-sm p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
                                <Bell className="w-5 h-5 text-amber-600" />
                                Notification Settings
                            </h3>

                            <div className="space-y-4">
                                {[
                                    { id: 'newOrders', label: 'New Orders', description: 'Get notified for new customer orders' },
                                    { id: 'lowStock', label: 'Low Stock Alerts', description: 'Alerts when inventory is running low' },
                                    { id: 'customerMessages', label: 'Customer Messages', description: 'Notifications for new customer messages' },
                                    { id: 'orderUpdates', label: 'Order Updates', description: 'Updates on order status changes' },
                                    { id: 'systemAlerts', label: 'System Alerts', description: 'Important system notifications' },
                                    { id: 'emailNotifications', label: 'Email Notifications', description: 'Receive notifications via email' }
                                ].map(notif => (
                                    <div key={notif.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                        <div>
                                            <p className="font-medium text-gray-900">{notif.label}</p>
                                            <p className="text-sm text-gray-500">{notif.description}</p>
                                        </div>
                                        <button
                                            onClick={() => handleNotificationToggle(notif.id)}
                                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings.notifications[notif.id] ? 'bg-amber-600' : 'bg-gray-300'}`}
                                        >
                                            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings.notifications[notif.id] ? 'translate-x-6' : 'translate-x-1'}`} />
                                        </button>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-6 p-4 bg-amber-50 rounded-lg">
                                <div className="flex items-center gap-3">
                                    <FaBell className="w-5 h-5 text-amber-600" />
                                    <div>
                                        <p className="font-medium text-amber-900">Notification Frequency</p>
                                        <p className="text-sm text-amber-700">Configure notification frequency in account settings</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                );

            case 'operations':
                return (
                    <motion.div variants={itemVariants} className="space-y-6">
                        <div className="bg-white rounded-xl shadow-sm p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
                                <Zap className="w-5 h-5 text-indigo-600" />
                                Operational Preferences
                            </h3>

                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-medium text-gray-900">Auto-Refresh Data</p>
                                        <p className="text-sm text-gray-500">Automatically refresh dashboard data</p>
                                    </div>
                                    <button
                                        onClick={() => handleSettingChange('autoRefreshData', null, !settings.autoRefreshData)}
                                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings.autoRefreshData ? 'bg-indigo-600' : 'bg-gray-300'}`}
                                    >
                                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings.autoRefreshData ? 'translate-x-6' : 'translate-x-1'}`} />
                                    </button>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-medium text-gray-900">Auto-Update Delivery Status</p>
                                        <p className="text-sm text-gray-500">Automatically update order delivery statuses</p>
                                    </div>
                                    <button
                                        onClick={() => handleSettingChange('autoUpdateDelivery', null, !settings.autoUpdateDelivery)}
                                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings.autoUpdateDelivery ? 'bg-indigo-600' : 'bg-gray-300'}`}
                                    >
                                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings.autoUpdateDelivery ? 'translate-x-6' : 'translate-x-1'}`} />
                                    </button>
                                </div>

                                <div>
                                    <div className="flex items-center justify-between mb-2">
                                        <p className="font-medium text-gray-900">Low Stock Threshold</p>
                                        <span className="text-xl font-bold text-indigo-600">{settings.lowStockThreshold}</span>
                                    </div>
                                    <p className="text-sm text-gray-500 mb-4">Set threshold for low stock alerts</p>
                                    <input
                                        type="range"
                                        min="1"
                                        max="50"
                                        value={settings.lowStockThreshold}
                                        onChange={(e) => handleSettingChange('lowStockThreshold', null, parseInt(e.target.value))}
                                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                                    />
                                    <div className="flex justify-between text-sm text-gray-500 mt-2">
                                        <span>1 unit</span>
                                        <span>50 units</span>
                                    </div>
                                </div>

                                <div>
                                    <p className="font-medium text-gray-900 mb-2">Default Order View</p>
                                    <p className="text-sm text-gray-500 mb-4">Choose which orders to show by default</p>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                        {['All', 'Pending', 'Processing', 'Completed'].map(view => (
                                            <button
                                                key={view}
                                                onClick={() => handleSettingChange('defaultOrderView', null, view.toLowerCase())}
                                                className={`p-3 rounded-lg text-center ${settings.defaultOrderView === view.toLowerCase() ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-700'}`}
                                            >
                                                <p className="font-medium">{view}</p>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                );

            case 'performance':
                return (
                    <motion.div variants={itemVariants} className="space-y-6">
                        <div className="bg-white rounded-xl shadow-sm p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
                                <FaCog className="w-5 h-5 text-gray-600" />
                                Performance & Accessibility
                            </h3>

                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-medium text-gray-900">Enable Animations</p>
                                        <p className="text-sm text-gray-500">Show interface animations and transitions</p>
                                    </div>
                                    <button
                                        onClick={() => handleSettingChange('animationsEnabled', null, !settings.animationsEnabled)}
                                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings.animationsEnabled ? 'bg-gray-800' : 'bg-gray-300'}`}
                                    >
                                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings.animationsEnabled ? 'translate-x-6' : 'translate-x-1'}`} />
                                    </button>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-medium text-gray-900">Reduced Motion</p>
                                        <p className="text-sm text-gray-500">Reduce motion for accessibility</p>
                                    </div>
                                    <button
                                        onClick={() => handleSettingChange('reducedMotion', null, !settings.reducedMotion)}
                                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings.reducedMotion ? 'bg-gray-800' : 'bg-gray-300'}`}
                                    >
                                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings.reducedMotion ? 'translate-x-6' : 'translate-x-1'}`} />
                                    </button>
                                </div>

                                <div>
                                    <p className="font-medium text-gray-900 mb-3">Data Refresh Interval</p>
                                    <p className="text-sm text-gray-500 mb-4">How often dashboard data should refresh</p>
                                    <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                                        {refreshIntervals.map(interval => (
                                            <button
                                                key={interval.value}
                                                onClick={() => handleSettingChange('refreshInterval', null, interval.value)}
                                                className={`p-3 rounded-lg text-center ${settings.refreshInterval === interval.value ? 'bg-gray-800 text-gray-100' : 'bg-gray-100 text-gray-700'}`}
                                            >
                                                <p className="font-medium">{interval.label}</p>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <FaShieldAlt className="w-5 h-5 text-gray-600" />
                                        <div>
                                            <p className="font-medium text-gray-900">Performance Tips</p>
                                            <p className="text-sm text-gray-600">Disabling animations and increasing refresh intervals can improve performance on slower connections.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                );

            default:
                return null;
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
                {/* Header */}
                <motion.div variants={itemVariants} className="mb-8">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                        <div>
                            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Store Dashboard Settings</h1>
                            <p className="text-gray-600">Customize your store dashboard appearance, layout, and behavior</p>
                        </div>
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Sidebar Navigation */}
                    <motion.div variants={itemVariants} className="lg:col-span-1">
                        <div className="bg-white rounded-xl shadow-sm p-4 sticky top-6">
                            <nav className="space-y-1">
                                {sections.map(section => {
                                    const Icon = section.icon;
                                    return (
                                        <button
                                            key={section.id}
                                            onClick={() => setActiveSection(section.id)}
                                            className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${activeSection === section.id ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'}`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <Icon className="w-5 h-5" />
                                                <span className="font-medium">{section.label}</span>
                                            </div>
                                            <ChevronRight className={`w-4 h-4 transition-transform ${activeSection === section.id ? 'rotate-90' : ''}`} />
                                        </button>
                                    );
                                })}
                            </nav>

                            <div className="mt-8 pt-6 border-t border-gray-200">
                                <div className="space-y-3">
                                    <button
                                        onClick={handleSaveSettings}
                                        disabled={saving}
                                        className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
                                    >
                                        {saving ? (
                                            <>
                                                <RefreshCw className="w-5 h-5 animate-spin" />
                                                Saving...
                                            </>
                                        ) : (
                                            <>
                                                <Save className="w-5 h-5" />
                                                Save Settings
                                            </>
                                        )}
                                    </button>

                                    <button
                                        onClick={handleResetToDefaults}
                                        className="w-full flex items-center justify-center gap-2 bg-gray-100 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                                    >
                                        <RefreshCw className="w-5 h-5" />
                                        Reset to Defaults
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Main Content */}
                    <div className="lg:col-span-3">
                        <AnimatePresence mode="wait">
                            {renderActiveSection()}
                        </AnimatePresence>

                        {/* Save Success Toast */}
                        <AnimatePresence>
                            {showSaveSuccess && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 10 }}
                                    className="fixed bottom-4 right-4 z-50"
                                >
                                    <div className="bg-green-50 border border-green-200 rounded-xl p-4 shadow-lg max-w-sm">
                                        <div className="flex items-center gap-3">
                                            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                                            <div>
                                                <p className="font-medium text-green-900">Settings Saved</p>
                                                <p className="text-sm text-green-700">Your dashboard preferences have been updated</p>
                                            </div>
                                            <button
                                                onClick={() => setShowSaveSuccess(false)}
                                                className="ml-auto text-green-600 hover:text-green-800"
                                            >
                                                <X className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default SettingStoreDashboard;
