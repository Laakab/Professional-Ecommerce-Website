import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Settings,
    Palette,
    LayoutDashboard,
    Bell,
    Zap,
    Save,
    RefreshCw,
    Sun,
    Moon,
    Monitor,
    Sidebar,
    Maximize2,
    Minimize2,
    Package,
    Truck,
    CheckCircle,
    DollarSign,
    Clock,
    Volume2,
    VolumeX,
    AlertCircle,
    MapPin,
    Battery,
    Wifi,
    WifiOff,
    ChevronRight,
    X,
    Info
} from 'lucide-react';
import {
    FaMotorcycle,
    FaMapMarkerAlt,
    FaBell,
    FaCog,
    FaShieldAlt,
    FaUserClock
} from 'react-icons/fa';

const SettingDeliverDashboard = () => {
    const [settings, setSettings] = useState({
        // Appearance & Theme
        themeMode: 'light',
        syncSystemTheme: false,
        accentColor: 'green',
        fontSize: 'medium',

        // Layout & Navigation
        sidebarCollapsed: false,
        sidebarDefault: 'collapsed',
        layoutMode: 'compact',
        stickyHeader: true,

        // Dashboard Widgets
        enabledWidgets: {
            assignedOrders: true,
            activeDeliveries: true,
            completedDeliveries: true,
            earningsSummary: true,
            todaySchedule: true,
            deliveryMap: true
        },

        // Notifications & Alerts
        notifications: {
            newAssignment: true,
            orderCancellation: true,
            statusUpdate: true,
            soundEnabled: true,
            arrivalAlert: true,
            trafficAlerts: true
        },

        // Operational Preferences
        autoRefreshOrders: true,
        defaultSorting: 'newest',
        deliveryStatus: 'available',
        lowBatteryAlert: true,
        offlineAlert: true,

        // Performance & Accessibility
        animationsEnabled: true,
        reducedMotion: false,
        refreshInterval: 60
    });

    const [saving, setSaving] = useState(false);
    const [showSaveSuccess, setShowSaveSuccess] = useState(false);
    const [activeSection, setActiveSection] = useState('appearance');

    const accentColors = [
        { id: 'green', name: 'Green', value: '#10B981' },
        { id: 'blue', name: 'Blue', value: '#3B82F6' },
        { id: 'orange', name: 'Orange', value: '#F59E0B' },
        { id: 'red', name: 'Red', value: '#EF4444' },
        { id: 'purple', name: 'Purple', value: '#8B5CF6' },
        { id: 'teal', name: 'Teal', value: '#14B8A6' }
    ];

    const fontSizes = [
        { id: 'small', name: 'Small', description: 'Compact text' },
        { id: 'medium', name: 'Medium', description: 'Default size' },
        { id: 'large', name: 'Large', description: 'Enhanced readability' }
    ];

    const layoutModes = [
        { id: 'compact', name: 'Compact', description: 'Maximize information density' },
        { id: 'comfortable', name: 'Comfortable', description: 'Better touch targets' }
    ];

    const refreshIntervals = [
        { value: 30, label: '30 seconds' },
        { value: 60, label: '1 minute' },
        { value: 180, label: '3 minutes' },
        { value: 300, label: '5 minutes' },
        { value: 600, label: '10 minutes' }
    ];

    const sortingOptions = [
        { id: 'newest', name: 'Newest First', description: 'Show latest orders first' },
        { id: 'nearest', name: 'Nearest First', description: 'Show closest deliveries first' },
        { id: 'urgent', name: 'Most Urgent', description: 'Show time-sensitive orders first' },
        { id: 'value', name: 'Highest Value', description: 'Show highest value orders first' }
    ];

    const deliveryStatuses = [
        { id: 'available', name: 'Available', description: 'Ready to accept deliveries' },
        { id: 'busy', name: 'Busy', description: 'Currently delivering' },
        { id: 'offline', name: 'Offline', description: 'Not accepting deliveries' }
    ];

    const widgets = [
        { id: 'assignedOrders', name: 'Assigned Orders', icon: Package, description: 'Orders assigned to you' },
        { id: 'activeDeliveries', name: 'Active Deliveries', icon: Truck, description: 'Currently in progress' },
        { id: 'completedDeliveries', name: 'Completed Deliveries', icon: CheckCircle, description: 'Today\'s completed' },
        { id: 'earningsSummary', name: 'Earnings Summary', icon: DollarSign, description: 'Today\'s earnings' },
        { id: 'todaySchedule', name: 'Today\'s Schedule', icon: FaUserClock, description: 'Delivery schedule' },
        { id: 'deliveryMap', name: 'Delivery Map', icon: FaMapMarkerAlt, description: 'Interactive delivery map' }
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

    const handleSaveSettings = () => {
        setSaving(true);
        setTimeout(() => {
            setSaving(false);
            setShowSaveSuccess(true);
            setTimeout(() => setShowSaveSuccess(false), 3000);
        }, 1000);
    };

    const handleResetToDefaults = () => {
        setSettings({
            themeMode: 'light',
            syncSystemTheme: false,
            accentColor: 'green',
            fontSize: 'medium',
            sidebarCollapsed: false,
            sidebarDefault: 'collapsed',
            layoutMode: 'compact',
            stickyHeader: true,
            enabledWidgets: {
                assignedOrders: true,
                activeDeliveries: true,
                completedDeliveries: true,
                earningsSummary: true,
                todaySchedule: true,
                deliveryMap: true
            },
            notifications: {
                newAssignment: true,
                orderCancellation: true,
                statusUpdate: true,
                soundEnabled: true,
                arrivalAlert: true,
                trafficAlerts: true
            },
            autoRefreshOrders: true,
            defaultSorting: 'newest',
            deliveryStatus: 'available',
            lowBatteryAlert: true,
            offlineAlert: true,
            animationsEnabled: true,
            reducedMotion: false,
            refreshInterval: 60
        });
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
        { id: 'widgets', label: 'Dashboard Widgets', icon: Package },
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
                                <Palette className="w-5 h-5 text-green-600" />
                                Appearance & Theme
                            </h3>

                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-medium text-gray-900">Theme Mode</p>
                                        <p className="text-sm text-gray-500">Choose interface color scheme</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => handleSettingChange('themeMode', null, 'light')}
                                            className={`flex items-center gap-2 px-4 py-2 rounded-lg ${settings.themeMode === 'light' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}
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
                                        <p className="text-sm text-gray-500">Follow system light/dark mode</p>
                                    </div>
                                    <button
                                        onClick={() => handleSettingChange('syncSystemTheme', null, !settings.syncSystemTheme)}
                                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings.syncSystemTheme ? 'bg-green-600' : 'bg-gray-300'}`}
                                    >
                                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings.syncSystemTheme ? 'translate-x-6' : 'translate-x-1'}`} />
                                    </button>
                                </div>

                                <div>
                                    <p className="font-medium text-gray-900 mb-3">Accent Color</p>
                                    <p className="text-sm text-gray-500 mb-4">Primary color for your dashboard</p>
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
                                    <p className="text-sm text-gray-500 mb-4">Text size for better readability on the go</p>
                                    <div className="grid grid-cols-3 gap-3">
                                        {fontSizes.map(size => (
                                            <button
                                                key={size.id}
                                                onClick={() => handleSettingChange('fontSize', null, size.id)}
                                                className={`p-4 rounded-lg text-center ${settings.fontSize === size.id ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}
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
                                <LayoutDashboard className="w-5 h-5 text-blue-600" />
                                Layout & Navigation
                            </h3>

                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-medium text-gray-900">Sidebar Default State</p>
                                        <p className="text-sm text-gray-500">How sidebar appears on dashboard load</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => handleSettingChange('sidebarDefault', null, 'expanded')}
                                            className={`flex items-center gap-2 px-4 py-2 rounded-lg ${settings.sidebarDefault === 'expanded' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
                                        >
                                            <Maximize2 className="w-4 h-4" />
                                            Expanded
                                        </button>
                                        <button
                                            onClick={() => handleSettingChange('sidebarDefault', null, 'collapsed')}
                                            className={`flex items-center gap-2 px-4 py-2 rounded-lg ${settings.sidebarDefault === 'collapsed' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
                                        >
                                            <Minimize2 className="w-4 h-4" />
                                            Collapsed
                                        </button>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-medium text-gray-900">Layout Density</p>
                                        <p className="text-sm text-gray-500">Choose between compact or comfortable layout</p>
                                    </div>
                                    <div className="flex gap-2">
                                        {layoutModes.map(mode => (
                                            <button
                                                key={mode.id}
                                                onClick={() => handleSettingChange('layoutMode', null, mode.id)}
                                                className={`flex items-center gap-2 px-4 py-2 rounded-lg ${settings.layoutMode === mode.id ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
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
                                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings.stickyHeader ? 'bg-blue-600' : 'bg-gray-300'}`}
                                    >
                                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings.stickyHeader ? 'translate-x-6' : 'translate-x-1'}`} />
                                    </button>
                                </div>

                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <div className="flex items-center gap-3 mb-3">
                                        <Sidebar className="w-5 h-5 text-gray-500" />
                                        <div>
                                            <p className="font-medium text-gray-900">Mobile Layout Preview</p>
                                            <p className="text-sm text-gray-500">Optimized for delivery drivers on mobile</p>
                                        </div>
                                    </div>
                                    <div className="h-40 bg-white border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                                        <div className="text-center">
                                            <FaMotorcycle className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                                            <p className="text-gray-500">Mobile-optimized layout</p>
                                            <p className="text-sm text-gray-400">Easy touch controls for drivers</p>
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
                                <Package className="w-5 h-5 text-orange-600" />
                                Dashboard Widgets
                            </h3>

                            <div className="mb-6">
                                <p className="text-gray-600 mb-4">Select which widgets appear on your delivery dashboard. Disabled widgets won't be visible during deliveries.</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {widgets.map(widget => {
                                    const Icon = widget.icon;
                                    const isEnabled = settings.enabledWidgets[widget.id];

                                    return (
                                        <motion.div
                                            key={widget.id}
                                            whileHover={{ y: -2 }}
                                            className={`p-4 rounded-xl border-2 transition-all ${isEnabled ? 'border-orange-200 bg-orange-50' : 'border-gray-200 bg-gray-50'}`}
                                        >
                                            <div className="flex items-center justify-between mb-3">
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isEnabled ? 'bg-orange-100' : 'bg-gray-200'}`}>
                                                        <Icon className={`w-5 h-5 ${isEnabled ? 'text-orange-600' : 'text-gray-500'}`} />
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold text-gray-900">{widget.name}</p>
                                                        <p className="text-sm text-gray-500">{widget.description}</p>
                                                    </div>
                                                </div>
                                                <button
                                                    onClick={() => handleWidgetToggle(widget.id)}
                                                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${isEnabled ? 'bg-orange-600' : 'bg-gray-300'}`}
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
                                        During active deliveries, essential widgets are always visible for optimal navigation.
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
                                <Bell className="w-5 h-5 text-red-600" />
                                Notifications & Alerts
                            </h3>

                            <div className="space-y-4">
                                {[
                                    { id: 'newAssignment', label: 'New Order Assignment', description: 'Alert when new delivery is assigned' },
                                    { id: 'orderCancellation', label: 'Order Cancellation', description: 'Alert when order is cancelled' },
                                    { id: 'statusUpdate', label: 'Status Update Alerts', description: 'Updates on order status changes' },
                                    { id: 'arrivalAlert', label: 'Arrival Alerts', description: 'Alerts before reaching destination' },
                                    { id: 'trafficAlerts', label: 'Traffic Alerts', description: 'Real-time traffic notifications' },
                                    { id: 'soundEnabled', label: 'Sound Notifications', description: 'Enable sound for alerts' }
                                ].map(notif => (
                                    <div key={notif.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                        <div className="flex items-center gap-3">
                                            {notif.id === 'soundEnabled' ? (
                                                settings.notifications[notif.id] ? (
                                                    <Volume2 className="w-5 h-5 text-green-600" />
                                                ) : (
                                                    <VolumeX className="w-5 h-5 text-gray-500" />
                                                )
                                            ) : (
                                                <Bell className="w-5 h-5 text-red-500" />
                                            )}
                                            <div>
                                                <p className="font-medium text-gray-900">{notif.label}</p>
                                                <p className="text-sm text-gray-500">{notif.description}</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => handleNotificationToggle(notif.id)}
                                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings.notifications[notif.id] ? 'bg-red-600' : 'bg-gray-300'}`}
                                        >
                                            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings.notifications[notif.id] ? 'translate-x-6' : 'translate-x-1'}`} />
                                        </button>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-6 p-4 bg-red-50 rounded-lg">
                                <div className="flex items-center gap-3">
                                    <AlertCircle className="w-5 h-5 text-red-600" />
                                    <div>
                                        <p className="font-medium text-red-900">Critical Alerts</p>
                                        <p className="text-sm text-red-700">Emergency and safety alerts cannot be disabled</p>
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
                                <Zap className="w-5 h-5 text-purple-600" />
                                Operational Preferences
                            </h3>

                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-medium text-gray-900">Auto-Refresh Orders</p>
                                        <p className="text-sm text-gray-500">Automatically refresh order list</p>
                                    </div>
                                    <button
                                        onClick={() => handleSettingChange('autoRefreshOrders', null, !settings.autoRefreshOrders)}
                                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings.autoRefreshOrders ? 'bg-purple-600' : 'bg-gray-300'}`}
                                    >
                                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings.autoRefreshOrders ? 'translate-x-6' : 'translate-x-1'}`} />
                                    </button>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-medium text-gray-900">Low Battery Alerts</p>
                                        <p className="text-sm text-gray-500">Alert when device battery is low</p>
                                    </div>
                                    <button
                                        onClick={() => handleSettingChange('lowBatteryAlert', null, !settings.lowBatteryAlert)}
                                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings.lowBatteryAlert ? 'bg-purple-600' : 'bg-gray-300'}`}
                                    >
                                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings.lowBatteryAlert ? 'translate-x-6' : 'translate-x-1'}`} />
                                    </button>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-medium text-gray-900">Offline Mode Alerts</p>
                                        <p className="text-sm text-gray-500">Alert when connection is lost</p>
                                    </div>
                                    <button
                                        onClick={() => handleSettingChange('offlineAlert', null, !settings.offlineAlert)}
                                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings.offlineAlert ? 'bg-purple-600' : 'bg-gray-300'}`}
                                    >
                                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings.offlineAlert ? 'translate-x-6' : 'translate-x-1'}`} />
                                    </button>
                                </div>

                                <div>
                                    <p className="font-medium text-gray-900 mb-3">Default Delivery Status</p>
                                    <p className="text-sm text-gray-500 mb-4">Your default availability status</p>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                        {deliveryStatuses.map(status => (
                                            <button
                                                key={status.id}
                                                onClick={() => handleSettingChange('deliveryStatus', null, status.id)}
                                                className={`p-4 rounded-lg text-center ${settings.deliveryStatus === status.id ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-700'}`}
                                            >
                                                <p className="font-medium">{status.name}</p>
                                                <p className="text-xs mt-1">{status.description}</p>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <p className="font-medium text-gray-900 mb-3">Default Order Sorting</p>
                                    <p className="text-sm text-gray-500 mb-4">How orders are displayed by default</p>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                        {sortingOptions.map(option => (
                                            <button
                                                key={option.id}
                                                onClick={() => handleSettingChange('defaultSorting', null, option.id)}
                                                className={`p-3 rounded-lg text-center ${settings.defaultSorting === option.id ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-700'}`}
                                            >
                                                <p className="font-medium">{option.name}</p>
                                                <p className="text-xs mt-1">{option.description}</p>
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
                                        <p className="text-sm text-gray-500">Show interface animations</p>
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
                                        <p className="text-sm text-gray-500">Minimize animations for accessibility</p>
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
                                    <p className="text-sm text-gray-500 mb-4">How often delivery data refreshes</p>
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
                                            <p className="text-sm text-gray-600">Longer refresh intervals conserve battery life and data usage for delivery drivers.</p>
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
                            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Deliver Dashboard Settings</h1>
                            <p className="text-gray-600">Customize your delivery dashboard for optimal performance and usability</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                                <Truck className="w-4 h-4 inline mr-1" />
                                Delivery Mode
                            </div>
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
                                            className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${activeSection === section.id ? 'bg-green-50 text-green-700' : 'text-gray-700 hover:bg-gray-50'}`}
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
                                        className="w-full flex items-center justify-center gap-2 bg-green-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors disabled:opacity-50"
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
                                                <p className="text-sm text-green-700">Delivery dashboard preferences updated</p>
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

export default SettingDeliverDashboard;