import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Settings,
    Palette,
    Layout,
    Bell,
    Shield,
    Zap,
    Save,
    RotateCcw,
    Check,
    Sun,
    Moon,
    Sidebar,
    Eye,
    EyeOff,
    Volume2,
    VolumeX,
    Clock,
    Lock,
    RefreshCw,
    ChevronDown,
    ChevronUp,
    AlertCircle
} from 'lucide-react';
import { FiGrid } from 'react-icons/fi';
import { RiDashboardLine } from 'react-icons/ri';

const SettingAdminDashboard = () => {
    // Initial settings state
    const [settings, setSettings] = useState({
        // Appearance & Theme
        theme: 'light',
        systemThemeSync: true,
        accentColor: 'blue',
        fontSize: 'medium',

        // Layout & Navigation
        sidebarPosition: 'left',
        sidebarAutoCollapse: false,
        layoutMode: 'spacious',
        stickyHeader: true,

        // Dashboard Widgets
        widgets: {
            salesChart: true,
            revenueCard: true,
            orderStats: true,
            userActivity: true,
            topProducts: true,
            recentOrders: true,
            trafficSources: false,
            inventoryStatus: true
        },

        // Notifications & Alerts
        systemNotifications: true,
        emailAlerts: true,
        orderAlerts: true,
        soundAlerts: false,

        // Security & Session
        autoLogoutTimeout: 30,
        loginActivityVisible: true,
        dashboardLockOnIdle: false,

        // Performance & Display
        animationsEnabled: true,
        reducedMotion: false,
        dataRefreshInterval: 5
    });

    const [activeSection, setActiveSection] = useState('appearance');
    const [isSaving, setIsSaving] = useState(false);
    const [showSaveSuccess, setShowSaveSuccess] = useState(false);
    const [expandedSections, setExpandedSections] = useState({
        appearance: true,
        layout: false,
        widgets: false,
        notifications: false,
        security: false,
        performance: false
    });

    // Toast notification state
    const [toast, setToast] = useState({
        show: false,
        message: '',
        type: 'success'
    });

    // Color options
    const colorOptions = [
        { id: 'blue', name: 'Blue', value: '#3b82f6' },
        { id: 'indigo', name: 'Indigo', value: '#6366f1' },
        { id: 'purple', name: 'Purple', value: '#8b5cf6' },
        { id: 'green', name: 'Green', value: '#10b981' },
        { id: 'orange', name: 'Orange', value: '#f97316' },
        { id: 'red', name: 'Red', value: '#ef4444' }
    ];

    // Font size options
    const fontSizeOptions = [
        { id: 'small', name: 'Small' },
        { id: 'medium', name: 'Medium' },
        { id: 'large', name: 'Large' }
    ];

    // Timeout options (minutes)
    const timeoutOptions = [5, 15, 30, 60, 120];

    // Refresh interval options (minutes)
    const refreshOptions = [1, 5, 10, 15, 30];

    // Widget list
    const widgetList = [
        { id: 'salesChart', name: 'Sales Chart', description: 'Visualize sales trends' },
        { id: 'revenueCard', name: 'Revenue Card', description: 'Total revenue overview' },
        { id: 'orderStats', name: 'Order Statistics', description: 'Order count and status' },
        { id: 'userActivity', name: 'User Activity', description: 'Recent user actions' },
        { id: 'topProducts', name: 'Top Products', description: 'Best selling products' },
        { id: 'recentOrders', name: 'Recent Orders', description: 'Latest order details' },
        { id: 'trafficSources', name: 'Traffic Sources', description: 'Website traffic analytics' },
        { id: 'inventoryStatus', name: 'Inventory Status', description: 'Stock levels overview' }
    ];

    // Handle setting changes
    const handleSettingChange = (section, key, value) => {
        setSettings(prev => ({
            ...prev,
            [section]: typeof prev[section] === 'object'
                ? { ...prev[section], [key]: value }
                : value
        }));
    };

    // Handle widget toggle
    const toggleWidget = (widgetId) => {
        setSettings(prev => ({
            ...prev,
            widgets: {
                ...prev.widgets,
                [widgetId]: !prev.widgets[widgetId]
            }
        }));
    };

    // Save settings
    const saveSettings = () => {
        setIsSaving(true);

        // Simulate API call
        setTimeout(() => {
            setIsSaving(false);
            showToast('Settings saved successfully!', 'success');
            setShowSaveSuccess(true);

            // Hide success message after 3 seconds
            setTimeout(() => setShowSaveSuccess(false), 3000);
        }, 800);
    };

    // Reset to defaults
    const resetToDefaults = () => {
        if (window.confirm('Are you sure you want to reset all settings to default? This action cannot be undone.')) {
            setSettings({
                theme: 'light',
                systemThemeSync: true,
                accentColor: 'blue',
                fontSize: 'medium',
                sidebarPosition: 'left',
                sidebarAutoCollapse: false,
                layoutMode: 'spacious',
                stickyHeader: true,
                widgets: {
                    salesChart: true,
                    revenueCard: true,
                    orderStats: true,
                    userActivity: true,
                    topProducts: true,
                    recentOrders: true,
                    trafficSources: false,
                    inventoryStatus: true
                },
                systemNotifications: true,
                emailAlerts: true,
                orderAlerts: true,
                soundAlerts: false,
                autoLogoutTimeout: 30,
                loginActivityVisible: true,
                dashboardLockOnIdle: false,
                animationsEnabled: true,
                reducedMotion: false,
                dataRefreshInterval: 5
            });
            showToast('Settings reset to defaults', 'info');
        }
    };

    // Show toast notification
    const showToast = (message, type = 'success') => {
        setToast({ show: true, message, type });
        setTimeout(() => setToast(prev => ({ ...prev, show: false })), 3000);
    };

    // Toggle section expansion
    const toggleSection = (section) => {
        setExpandedSections(prev => ({
            ...prev,
            [section]: !prev[section]
        }));
    };

    // Animation variants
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
            opacity: 1,
            transition: {
                duration: 0.4
            }
        }
    };

    const slideUpVariants = {
        hidden: { y: 10, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.3 }
        },
        exit: { y: -10, opacity: 0 }
    };

    return (
        <motion.div
            className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
        >
            {/* Toast Notification */}
            <AnimatePresence>
                {toast.show && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className={`fixed top-4 right-4 md:top-6 md:right-6 z-50 rounded-lg px-4 py-3 shadow-lg flex items-center gap-3 ${toast.type === 'success'
                            ? 'bg-green-50 text-green-800 border border-green-200'
                            : 'bg-blue-50 text-blue-800 border border-blue-200'
                            }`}
                    >
                        <Check className="w-5 h-5" />
                        <span className="font-medium">{toast.message}</span>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <motion.div variants={itemVariants} className="mb-8">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                        <div>
                            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-3">
                                <Settings className="w-8 h-8 text-indigo-600" />
                                Admin Dashboard Settings
                            </h1>
                            <p className="text-gray-600 mt-2">
                                Customize your dashboard appearance, behavior, and preferences
                            </p>
                        </div>

                        {/* Save Success Indicator */}
                        <AnimatePresence>
                            {showSaveSuccess && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-lg"
                                >
                                    <Check className="w-4 h-4" />
                                    <span className="text-sm font-medium">Settings saved</span>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>

                <div className="flex flex-col lg:flex-row gap-6">
                    {/* Left Navigation - Desktop */}
                    <motion.div
                        variants={itemVariants}
                        className="hidden lg:block w-64 flex-shrink-0"
                    >
                        <div className="sticky top-6 space-y-1">
                            {[
                                { id: 'appearance', icon: Palette, label: 'Appearance' },
                                { id: 'layout', icon: Layout, label: 'Layout' },
                                { id: 'widgets', icon: RiDashboardLine, label: 'Widgets' },
                                { id: 'notifications', icon: Bell, label: 'Notifications' },
                                { id: 'security', icon: Shield, label: 'Security' },
                                { id: 'performance', icon: Zap, label: 'Performance' }
                            ].map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => {
                                        setActiveSection(item.id);
                                        document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
                                    }}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${activeSection === item.id
                                        ? 'bg-indigo-50 text-indigo-700 border border-indigo-100'
                                        : 'text-gray-700 hover:bg-gray-100'
                                        }`}
                                >
                                    <item.icon className="w-5 h-5" />
                                    <span className="font-medium">{item.label}</span>
                                </button>
                            ))}
                        </div>
                    </motion.div>

                    {/* Main Content */}
                    <div className="flex-1">
                        {/* Appearance & Theme Settings */}
                        <motion.section
                            id="appearance"
                            variants={itemVariants}
                            className="mb-6"
                        >
                            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                                {/* Section Header */}
                                <button
                                    onClick={() => toggleSection('appearance')}
                                    className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-indigo-50 rounded-lg">
                                            <Palette className="w-6 h-6 text-indigo-600" />
                                        </div>
                                        <div>
                                            <h2 className="text-xl font-bold text-gray-900">Appearance & Theme</h2>
                                            <p className="text-gray-600 text-sm mt-1">Customize dashboard colors and theme</p>
                                        </div>
                                    </div>
                                    {expandedSections.appearance ? (
                                        <ChevronUp className="w-5 h-5 text-gray-400" />
                                    ) : (
                                        <ChevronDown className="w-5 h-5 text-gray-400" />
                                    )}
                                </button>

                                {/* Section Content */}
                                <AnimatePresence>
                                    {expandedSections.appearance && (
                                        <motion.div
                                            initial="hidden"
                                            animate="visible"
                                            exit="hidden"
                                            variants={slideUpVariants}
                                            className="px-6 pb-6 border-t"
                                        >
                                            <div className="space-y-6 pt-6">
                                                {/* Theme Toggle */}
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                    <div>
                                                        <label className="block text-sm font-medium text-gray-900 mb-3">
                                                            Theme Mode
                                                        </label>
                                                        <div className="flex gap-2">
                                                            <button
                                                                onClick={() => handleSettingChange('theme', 'light')}
                                                                className={`flex-1 flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${settings.theme === 'light'
                                                                    ? 'border-blue-500 bg-blue-50'
                                                                    : 'border-gray-200 hover:border-gray-300'
                                                                    }`}
                                                            >
                                                                <Sun className={`w-6 h-6 mb-2 ${settings.theme === 'light' ? 'text-blue-600' : 'text-gray-400'}`} />
                                                                <span className={`font-medium ${settings.theme === 'light' ? 'text-blue-700' : 'text-gray-700'}`}>
                                                                    Light
                                                                </span>
                                                            </button>
                                                            <button
                                                                onClick={() => handleSettingChange('theme', 'dark')}
                                                                className={`flex-1 flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${settings.theme === 'dark'
                                                                    ? 'border-blue-500 bg-blue-50'
                                                                    : 'border-gray-200 hover:border-gray-300'
                                                                    }`}
                                                            >
                                                                <Moon className={`w-6 h-6 mb-2 ${settings.theme === 'dark' ? 'text-blue-600' : 'text-gray-400'}`} />
                                                                <span className={`font-medium ${settings.theme === 'dark' ? 'text-blue-700' : 'text-gray-700'}`}>
                                                                    Dark
                                                                </span>
                                                            </button>
                                                        </div>
                                                    </div>

                                                    {/* System Theme Sync */}
                                                    <div>
                                                        <label className="block text-sm font-medium text-gray-900 mb-3">
                                                            System Theme Sync
                                                        </label>
                                                        <ToggleSwitch
                                                            checked={settings.systemThemeSync}
                                                            onChange={(checked) => handleSettingChange('systemThemeSync', checked)}
                                                            label="Sync with system theme"
                                                        />
                                                        <p className="text-gray-500 text-sm mt-2">
                                                            Automatically switch between light and dark mode based on your system preferences
                                                        </p>
                                                    </div>
                                                </div>

                                                {/* Accent Color */}
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-900 mb-3">
                                                        Accent Color
                                                    </label>
                                                    <div className="flex flex-wrap gap-3">
                                                        {colorOptions.map((color) => (
                                                            <button
                                                                key={color.id}
                                                                onClick={() => handleSettingChange('accentColor', color.id)}
                                                                className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all ${settings.accentColor === color.id
                                                                    ? 'border-gray-300 bg-gray-50'
                                                                    : 'border-transparent hover:border-gray-200'
                                                                    }`}
                                                            >
                                                                <div
                                                                    className="w-6 h-6 rounded-full"
                                                                    style={{ backgroundColor: color.value }}
                                                                />
                                                                <span className="font-medium">{color.name}</span>
                                                                {settings.accentColor === color.id && (
                                                                    <Check className="w-4 h-4 text-green-600" />
                                                                )}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>

                                                {/* Font Size */}
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-900 mb-3">
                                                        Font Size
                                                    </label>
                                                    <div className="flex gap-3">
                                                        {fontSizeOptions.map((size) => (
                                                            <button
                                                                key={size.id}
                                                                onClick={() => handleSettingChange('fontSize', size.id)}
                                                                className={`flex-1 py-3 rounded-lg border-2 transition-all ${settings.fontSize === size.id
                                                                    ? 'border-blue-500 bg-blue-50 text-blue-700 font-medium'
                                                                    : 'border-gray-200 text-gray-700 hover:border-gray-300'
                                                                    }`}
                                                            >
                                                                {size.name}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.section>

                        {/* Layout & Navigation Settings */}
                        <motion.section
                            id="layout"
                            variants={itemVariants}
                            className="mb-6"
                        >
                            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                                <button
                                    onClick={() => toggleSection('layout')}
                                    className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-green-50 rounded-lg">
                                            <Layout className="w-6 h-6 text-green-600" />
                                        </div>
                                        <div>
                                            <h2 className="text-xl font-bold text-gray-900">Layout & Navigation</h2>
                                            <p className="text-gray-600 text-sm mt-1">Adjust dashboard layout and sidebar</p>
                                        </div>
                                    </div>
                                    {expandedSections.layout ? (
                                        <ChevronUp className="w-5 h-5 text-gray-400" />
                                    ) : (
                                        <ChevronDown className="w-5 h-5 text-gray-400" />
                                    )}
                                </button>

                                <AnimatePresence>
                                    {expandedSections.layout && (
                                        <motion.div
                                            initial="hidden"
                                            animate="visible"
                                            exit="hidden"
                                            variants={slideUpVariants}
                                            className="px-6 pb-6 border-t"
                                        >
                                            <div className="space-y-6 pt-6">
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                    {/* Sidebar Position */}
                                                    <div>
                                                        <label className="block text-sm font-medium text-gray-900 mb-3">
                                                            Sidebar Position
                                                        </label>
                                                        <div className="flex gap-3">
                                                            {[
                                                                { id: 'left', label: 'Left' },
                                                                { id: 'collapsible', label: 'Collapsible' }
                                                            ].map((option) => (
                                                                <button
                                                                    key={option.id}
                                                                    onClick={() => handleSettingChange('sidebarPosition', option.id)}
                                                                    className={`flex-1 py-3 rounded-lg border-2 transition-all ${settings.sidebarPosition === option.id
                                                                        ? 'border-blue-500 bg-blue-50 text-blue-700 font-medium'
                                                                        : 'border-gray-200 text-gray-700 hover:border-gray-300'
                                                                        }`}
                                                                >
                                                                    {option.label}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    </div>

                                                    {/* Layout Mode */}
                                                    <div>
                                                        <label className="block text-sm font-medium text-gray-900 mb-3">
                                                            Layout Density
                                                        </label>
                                                        <div className="flex gap-3">
                                                            {[
                                                                { id: 'compact', label: 'Compact' },
                                                                { id: 'spacious', label: 'Spacious' }
                                                            ].map((option) => (
                                                                <button
                                                                    key={option.id}
                                                                    onClick={() => handleSettingChange('layoutMode', option.id)}
                                                                    className={`flex-1 py-3 rounded-lg border-2 transition-all ${settings.layoutMode === option.id
                                                                        ? 'border-blue-500 bg-blue-50 text-blue-700 font-medium'
                                                                        : 'border-gray-200 text-gray-700 hover:border-gray-300'
                                                                        }`}
                                                                >
                                                                    {option.label}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                    <ToggleSwitch
                                                        checked={settings.sidebarAutoCollapse}
                                                        onChange={(checked) => handleSettingChange('sidebarAutoCollapse', checked)}
                                                        label="Auto-collapse sidebar"
                                                        description="Automatically collapse sidebar on smaller screens"
                                                    />
                                                    <ToggleSwitch
                                                        checked={settings.stickyHeader}
                                                        onChange={(checked) => handleSettingChange('stickyHeader', checked)}
                                                        label="Sticky header"
                                                        description="Keep header visible when scrolling"
                                                    />
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.section>

                        {/* Dashboard Widgets Settings */}
                        <motion.section
                            id="widgets"
                            variants={itemVariants}
                            className="mb-6"
                        >
                            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                                <button
                                    onClick={() => toggleSection('widgets')}
                                    className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-purple-50 rounded-lg">
                                            <FiGrid className="w-6 h-6 text-purple-600" />
                                        </div>
                                        <div>
                                            <h2 className="text-xl font-bold text-gray-900">Dashboard Widgets</h2>
                                            <p className="text-gray-600 text-sm mt-1">Manage visible dashboard components</p>
                                        </div>
                                    </div>
                                    {expandedSections.widgets ? (
                                        <ChevronUp className="w-5 h-5 text-gray-400" />
                                    ) : (
                                        <ChevronDown className="w-5 h-5 text-gray-400" />
                                    )}
                                </button>

                                <AnimatePresence>
                                    {expandedSections.widgets && (
                                        <motion.div
                                            initial="hidden"
                                            animate="visible"
                                            exit="hidden"
                                            variants={slideUpVariants}
                                            className="px-6 pb-6 border-t"
                                        >
                                            <div className="pt-6">
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                    {widgetList.map((widget) => (
                                                        <motion.div
                                                            key={widget.id}
                                                            whileHover={{ y: -2 }}
                                                            className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all ${settings.widgets[widget.id]
                                                                ? 'border-green-200 bg-green-50'
                                                                : 'border-gray-200 hover:border-gray-300'
                                                                }`}
                                                        >
                                                            <div className="flex items-center gap-3">
                                                                <div className={`p-2 rounded-lg ${settings.widgets[widget.id] ? 'bg-green-100' : 'bg-gray-100'
                                                                    }`}>
                                                                    {settings.widgets[widget.id] ? (
                                                                        <Eye className="w-4 h-4 text-green-600" />
                                                                    ) : (
                                                                        <EyeOff className="w-4 h-4 text-gray-500" />
                                                                    )}
                                                                </div>
                                                                <div>
                                                                    <h3 className="font-medium text-gray-900">{widget.name}</h3>
                                                                    <p className="text-sm text-gray-600">{widget.description}</p>
                                                                </div>
                                                            </div>
                                                            <ToggleSwitch
                                                                checked={settings.widgets[widget.id]}
                                                                onChange={() => toggleWidget(widget.id)}
                                                                small
                                                            />
                                                        </motion.div>
                                                    ))}
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.section>

                        {/* Notifications & Alerts Settings */}
                        <motion.section
                            id="notifications"
                            variants={itemVariants}
                            className="mb-6"
                        >
                            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                                <button
                                    onClick={() => toggleSection('notifications')}
                                    className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-yellow-50 rounded-lg">
                                            <Bell className="w-6 h-6 text-yellow-600" />
                                        </div>
                                        <div>
                                            <h2 className="text-xl font-bold text-gray-900">Notifications & Alerts</h2>
                                            <p className="text-gray-600 text-sm mt-1">Configure dashboard notifications</p>
                                        </div>
                                    </div>
                                    {expandedSections.notifications ? (
                                        <ChevronUp className="w-5 h-5 text-gray-400" />
                                    ) : (
                                        <ChevronDown className="w-5 h-5 text-gray-400" />
                                    )}
                                </button>

                                <AnimatePresence>
                                    {expandedSections.notifications && (
                                        <motion.div
                                            initial="hidden"
                                            animate="visible"
                                            exit="hidden"
                                            variants={slideUpVariants}
                                            className="px-6 pb-6 border-t"
                                        >
                                            <div className="space-y-6 pt-6">
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                    <ToggleSwitch
                                                        checked={settings.systemNotifications}
                                                        onChange={(checked) => handleSettingChange('systemNotifications', checked)}
                                                        label="System notifications"
                                                        description="Receive system updates and alerts"
                                                    />
                                                    <ToggleSwitch
                                                        checked={settings.emailAlerts}
                                                        onChange={(checked) => handleSettingChange('emailAlerts', checked)}
                                                        label="Email alerts"
                                                        description="Get important alerts via email"
                                                    />
                                                    <ToggleSwitch
                                                        checked={settings.orderAlerts}
                                                        onChange={(checked) => handleSettingChange('orderAlerts', checked)}
                                                        label="Order alerts"
                                                        description="Notifications for new orders"
                                                    />
                                                    <ToggleSwitch
                                                        checked={settings.soundAlerts}
                                                        onChange={(checked) => handleSettingChange('soundAlerts', checked)}
                                                        label="Sound alerts"
                                                        description="Play sound for notifications"
                                                        icon={settings.soundAlerts ? Volume2 : VolumeX}
                                                    />
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.section>

                        {/* Security & Session Settings */}
                        <motion.section
                            id="security"
                            variants={itemVariants}
                            className="mb-6"
                        >
                            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                                <button
                                    onClick={() => toggleSection('security')}
                                    className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-red-50 rounded-lg">
                                            <Shield className="w-6 h-6 text-red-600" />
                                        </div>
                                        <div>
                                            <h2 className="text-xl font-bold text-gray-900">Security & Session</h2>
                                            <p className="text-gray-600 text-sm mt-1">Configure security preferences</p>
                                        </div>
                                    </div>
                                    {expandedSections.security ? (
                                        <ChevronUp className="w-5 h-5 text-gray-400" />
                                    ) : (
                                        <ChevronDown className="w-5 h-5 text-gray-400" />
                                    )}
                                </button>

                                <AnimatePresence>
                                    {expandedSections.security && (
                                        <motion.div
                                            initial="hidden"
                                            animate="visible"
                                            exit="hidden"
                                            variants={slideUpVariants}
                                            className="px-6 pb-6 border-t"
                                        >
                                            <div className="space-y-6 pt-6">
                                                {/* Auto Logout Timeout */}
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-900 mb-3">
                                                        Auto Logout Timeout
                                                    </label>
                                                    <div className="flex flex-wrap gap-3">
                                                        {timeoutOptions.map((timeout) => (
                                                            <button
                                                                key={timeout}
                                                                onClick={() => handleSettingChange('autoLogoutTimeout', timeout)}
                                                                className={`px-4 py-2 rounded-lg border-2 transition-all ${settings.autoLogoutTimeout === timeout
                                                                    ? 'border-blue-500 bg-blue-50 text-blue-700 font-medium'
                                                                    : 'border-gray-200 text-gray-700 hover:border-gray-300'
                                                                    }`}
                                                            >
                                                                {timeout} minutes
                                                            </button>
                                                        ))}
                                                    </div>
                                                    <div className="flex items-center gap-2 mt-4 p-3 bg-gray-50 rounded-lg">
                                                        <Clock className="w-4 h-4 text-gray-500" />
                                                        <span className="text-sm text-gray-600">
                                                            Current session will expire after {settings.autoLogoutTimeout} minutes of inactivity
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                    <ToggleSwitch
                                                        checked={settings.loginActivityVisible}
                                                        onChange={(checked) => handleSettingChange('loginActivityVisible', checked)}
                                                        label="Show login activity"
                                                        description="Display recent login attempts"
                                                    />
                                                    <ToggleSwitch
                                                        checked={settings.dashboardLockOnIdle}
                                                        onChange={(checked) => handleSettingChange('dashboardLockOnIdle', checked)}
                                                        label="Lock dashboard on idle"
                                                        description="Require password after idle period"
                                                        icon={Lock}
                                                    />
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.section>

                        {/* Performance & Display Settings */}
                        <motion.section
                            id="performance"
                            variants={itemVariants}
                            className="mb-6"
                        >
                            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                                <button
                                    onClick={() => toggleSection('performance')}
                                    className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-blue-50 rounded-lg">
                                            <Zap className="w-6 h-6 text-blue-600" />
                                        </div>
                                        <div>
                                            <h2 className="text-xl font-bold text-gray-900">Performance & Display</h2>
                                            <p className="text-gray-600 text-sm mt-1">Optimize dashboard performance</p>
                                        </div>
                                    </div>
                                    {expandedSections.performance ? (
                                        <ChevronUp className="w-5 h-5 text-gray-400" />
                                    ) : (
                                        <ChevronDown className="w-5 h-5 text-gray-400" />
                                    )}
                                </button>

                                <AnimatePresence>
                                    {expandedSections.performance && (
                                        <motion.div
                                            initial="hidden"
                                            animate="visible"
                                            exit="hidden"
                                            variants={slideUpVariants}
                                            className="px-6 pb-6 border-t"
                                        >
                                            <div className="space-y-6 pt-6">
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                    <ToggleSwitch
                                                        checked={settings.animationsEnabled}
                                                        onChange={(checked) => handleSettingChange('animationsEnabled', checked)}
                                                        label="Enable animations"
                                                        description="Smooth transitions and animations"
                                                    />
                                                    <ToggleSwitch
                                                        checked={settings.reducedMotion}
                                                        onChange={(checked) => handleSettingChange('reducedMotion', checked)}
                                                        label="Reduced motion"
                                                        description="Minimize animations for accessibility"
                                                    />
                                                </div>

                                                {/* Data Refresh Interval */}
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-900 mb-3">
                                                        Data Refresh Interval
                                                    </label>
                                                    <div className="flex flex-wrap gap-3">
                                                        {refreshOptions.map((interval) => (
                                                            <button
                                                                key={interval}
                                                                onClick={() => handleSettingChange('dataRefreshInterval', interval)}
                                                                className={`px-4 py-2 rounded-lg border-2 transition-all ${settings.dataRefreshInterval === interval
                                                                    ? 'border-blue-500 bg-blue-50 text-blue-700 font-medium'
                                                                    : 'border-gray-200 text-gray-700 hover:border-gray-300'
                                                                    }`}
                                                            >
                                                                {interval} minute{interval !== 1 ? 's' : ''}
                                                            </button>
                                                        ))}
                                                    </div>
                                                    <div className="flex items-center gap-2 mt-4 p-3 bg-gray-50 rounded-lg">
                                                        <RefreshCw className="w-4 h-4 text-gray-500" />
                                                        <span className="text-sm text-gray-600">
                                                            Dashboard data refreshes every {settings.dataRefreshInterval} minute{settings.dataRefreshInterval !== 1 ? 's' : ''}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.section>

                        {/* Save & Reset Controls */}
                        <motion.div variants={itemVariants}>
                            <div className="bg-white rounded-2xl shadow-sm p-6">
                                <div className="flex flex-col md:flex-row gap-4">
                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={saveSettings}
                                        disabled={isSaving}
                                        className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-6 rounded-lg flex items-center justify-center gap-3 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isSaving ? (
                                            <>
                                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                                Saving...
                                            </>
                                        ) : (
                                            <>
                                                <Save className="w-5 h-5" />
                                                Save All Settings
                                            </>
                                        )}
                                    </motion.button>

                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={resetToDefaults}
                                        className="flex-1 border-2 border-gray-300 hover:border-gray-400 text-gray-700 font-medium py-3 px-6 rounded-lg flex items-center justify-center gap-3 transition-colors"
                                    >
                                        <RotateCcw className="w-5 h-5" />
                                        Reset to Defaults
                                    </motion.button>
                                </div>

                                <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                                    <div className="flex items-start gap-3">
                                        <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                                        <div>
                                            <p className="text-sm text-yellow-800 font-medium">Settings are stored locally</p>
                                            <p className="text-sm text-yellow-700 mt-1">
                                                These settings are saved to your browser's local storage. To apply changes across devices, use the "Save to Cloud" feature when available.
                                            </p>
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

// Toggle Switch Component
const ToggleSwitch = ({ checked, onChange, label, description, icon: Icon, small = false }) => {
    return (
        <div className="flex items-start gap-3">
            <button
                onClick={() => onChange(!checked)}
                className={`relative inline-flex items-center flex-shrink-0 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${small ? 'w-11 h-6' : 'w-14 h-8'
                    } ${checked ? 'bg-indigo-600' : 'bg-gray-300'}`}
                role="switch"
                aria-checked={checked}
            >
                <span
                    className={`inline-block transform rounded-full bg-white transition-transform ${small
                        ? 'w-4 h-4' + (checked ? ' translate-x-6' : ' translate-x-1')
                        : 'w-6 h-6' + (checked ? ' translate-x-7' : ' translate-x-1')
                        }`}
                />
            </button>
            <div className="flex-1">
                <div className="flex items-center gap-2">
                    {Icon && <Icon className="w-4 h-4 text-gray-500" />}
                    <span className={`font-medium text-gray-900 ${small ? 'text-sm' : ''}`}>
                        {label}
                    </span>
                </div>
                {description && (
                    <p className="text-gray-500 text-sm mt-1">{description}</p>
                )}
            </div>
        </div>
    );
};

export default SettingAdminDashboard;