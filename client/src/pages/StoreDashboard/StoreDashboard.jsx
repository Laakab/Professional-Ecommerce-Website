import React, { useState, useEffect } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Package,
  PackagePlus,
  Calendar,
  CalendarPlus,
  Tag,
  Megaphone,
  ImagePlus,
  Store,
  Settings,
  User,
  Menu,
  X,
  ChevronRight,
  ShoppingCart,
  Bell,
  MessageSquare,
  LogOut,
  PlusCircle,
  BarChart2,
  CalendarDays,
  Shield
} from 'lucide-react';
import SellerAdminChatBot from '../../components/Chat/SellerAdminChatBot';

// Notification Center Component
const NotificationCenter = ({ isOpen, onClose }) => {
  const notifications = [
    { id: 1, title: 'New Order Received', message: 'Order #S12345 has been placed', time: '5 min ago', unread: true },
    { id: 2, title: 'Low Stock Alert', message: 'Product "Premium Headphones" is running low', time: '1 hour ago', unread: true },
    { id: 3, title: 'Campaign Update', message: 'Your "Summer Sale" offer is now active', time: '2 hours ago', unread: false },
    { id: 4, title: 'System Message', message: 'Store maintenance scheduled for tonight', time: '5 hours ago', unread: false },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl z-50 border border-gray-100 overflow-hidden"
        >
          <div className="p-4 bg-blue-600 text-white flex justify-between items-center">
            <h3 className="text-lg font-bold">Notifications</h3>
            <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs font-medium">2 new</span>
          </div>
          <div className="max-h-96 overflow-y-auto custom-scrollbar">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-4 border-b border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors ${notification.unread ? 'bg-blue-50/50' : ''}`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-gray-800 text-sm">{notification.title}</h4>
                    <p className="text-xs text-gray-600 mt-1 leading-relaxed">{notification.message}</p>
                    <span className="text-[10px] text-gray-400 mt-2 block uppercase font-bold tracking-wider">{notification.time}</span>
                  </div>
                  {notification.unread && (
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="p-3 bg-gray-50 text-center">
            <button className="text-blue-600 hover:text-blue-800 text-xs font-bold uppercase tracking-widest">
              View All Notifications
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Remote mock chatbot definition

const StoreDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [chatbotOpen, setChatbotOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user')) || { name: 'Seller' };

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

  const { sellerId, storeId } = getSellerInfo();
  const [settings, setSettings] = useState(null);

  const fetchSettings = async () => {
    if (!sellerId) return;
    try {
      const response = await fetch(`/api/seller/settings?sellerId=${sellerId}&storeId=${storeId}`);
      if (response.ok) {
        const data = await response.json();
        if (data && Object.keys(data).length > 0) {
          setSettings(data);
          // Apply sidebar default setting immediately
          if (data.sidebarDefault) {
            setSidebarOpen(data.sidebarDefault === 'expanded');
          }
        }
      }
    } catch (error) {
      console.error('Failed to fetch store settings:', error);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, [sellerId, storeId]);

  const sidebarLinks = [
    { id: 1, name: 'Dashboard', icon: BarChart2, path: '/store-dashboard' },
    { id: 16, name: 'Calendar', icon: CalendarDays, path: '/store-dashboard/calendar' },
    { id: 17, name: 'Messages', icon: MessageSquare, path: '/store-dashboard/messages' },
    { id: 2, name: 'Add Product', icon: PackagePlus, path: '/store-dashboard/add-product' },
    { id: 3, name: 'Product Table', icon: Package, path: '/store-dashboard/product-table' },
    { id: 4, name: 'Add Event', icon: CalendarPlus, path: '/store-dashboard/add-event' },
    { id: 5, name: 'Event Table', icon: Calendar, path: '/store-dashboard/event-table' },
    { id: 6, name: 'Add Offer', icon: PlusCircle, path: '/store-dashboard/add-offer' },
    { id: 7, name: 'Offer Table', icon: Tag, path: '/store-dashboard/offer-table' },
    { id: 8, name: 'Add Ads', icon: ImagePlus, path: '/store-dashboard/add-ads' },
    { id: 9, name: 'Ads Table', icon: Megaphone, path: '/store-dashboard/ads-table' },
    { id: 15, name: 'Store Orders', icon: ShoppingCart, path: '/store-dashboard/orders' },
    { id: 18, name: 'Product Reviews', icon: MessageSquare, path: '/store-dashboard/product-reviews' },
    { id: 10, name: 'Customize Store', icon: Settings, path: '/store-dashboard/customize' },
    { id: 11, name: 'Visit Store', icon: Store, path: `/store/${storeId}` },
    { id: 12, name: 'Profile', icon: User, path: '/store-dashboard/profile' },
    { id: 14, name: 'EditProfile', icon: Store, path: '/store-dashboard/edit-profile' },
    { id: 13, name: 'Settings', icon: Settings, path: '/store-dashboard/settings' },
  ];

  const handleLogout = () => {
    // Logic for logout
    navigate('/login');
  };

  const getPageTitle = () => {
    const link = sidebarLinks.find(l => l.path === location.pathname);
    return link ? link.name : 'Store Management';
  };

  return (
    <div className={`flex h-screen bg-gray-50 font-sans overflow-hidden ${settings?.themeMode === 'dark' ? 'dark' : ''}`}>
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarOpen ? '280px' : '80px' }}
        className="bg-gray-900 text-white h-screen flex flex-col relative z-30 shadow-2xl overflow-hidden transition-all duration-300"
      >
        <div className="p-6 flex-shrink-0 flex items-center justify-between">
          {sidebarOpen ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20">
                <Store size={22} className="text-white" />
              </div>
              <span className="text-xl font-black tracking-tight">STORE<span className="text-blue-500">PRO</span></span>
            </motion.div>
          ) : (
            <div className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center mx-auto">
              <Store size={20} className="text-blue-500" />
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 mt-6 overflow-y-auto custom-scrollbar px-4 space-y-1.5 pb-24">
          {sidebarLinks.map((link) => (
            <NavLink
              key={link.id}
              to={link.path}
              end={link.path === '/store-dashboard'}
              className={({ isActive }) => `
                flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group relative
                ${isActive
                  ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/30'
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'}
              `}
            >
              <link.icon size={20} className={`flex-shrink-0 ${sidebarOpen ? '' : 'mx-auto'}`} />
              {sidebarOpen && (
                <motion.span initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="font-bold tracking-wide whitespace-nowrap">
                  {link.name}
                </motion.span>
              )}
              {!sidebarOpen && (
                <div className="absolute left-full ml-4 px-3 py-1.5 bg-gray-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none shadow-xl border border-white/10 font-bold uppercase tracking-widest">
                  {link.name}
                </div>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-white/5 mt-auto bg-gray-900/50 backdrop-blur-md">
          <button
            onClick={handleLogout}
            className={`flex items-center justify-center gap-4 px-4 py-3 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-xl transition-all duration-300 w-full group ${!sidebarOpen ? 'px-0' : ''}`}
          >
            <LogOut size={20} className="flex-shrink-0" />
            {sidebarOpen && <span className="font-black uppercase tracking-widest text-sm">Logout</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className={`h-20 bg-white border-b border-gray-200 flex items-center justify-between px-8 z-20 ${settings?.stickyHeader ? 'sticky top-0' : ''}`}>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 transition-all active:scale-95"
            >
              <Menu size={20} />
            </button>
            <h2 className="text-xl font-black text-gray-800 uppercase tracking-tight">{getPageTitle()}</h2>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative">
              <button
                onClick={() => setNotificationOpen(!notificationOpen)}
                className="p-3 bg-gray-50 text-gray-600 rounded-2xl hover:bg-blue-50 hover:text-blue-600 transition-all relative border border-gray-100 shadow-sm"
              >
                <Bell size={22} />
                <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
              </button>
              <NotificationCenter isOpen={notificationOpen} onClose={() => setNotificationOpen(false)} />
            </div>

            <button
              onClick={() => setChatbotOpen(!chatbotOpen)}
              className="p-3 bg-gray-50 text-gray-600 rounded-2xl hover:bg-purple-50 hover:text-purple-600 transition-all border border-gray-100 shadow-sm"
            >
              <MessageSquare size={22} />
            </button>

            <div className="h-10 w-[1px] bg-gray-200"></div>

            <div className="flex items-center gap-4 pl-2 cursor-pointer group" onClick={() => navigate('/store-dashboard/profile')}>
              <div className="text-right hidden sm:block">
                <p className="text-sm font-black text-gray-900 group-hover:text-blue-600 transition-colors uppercase tracking-wider">{user.name}</p>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Store Owner</p>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-600/20 group-hover:scale-105 transition-transform overflow-hidden border-2 border-white">
                <User size={24} className="text-white" />
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8 bg-gray-50/50 custom-scrollbar">
          <div className="max-w-[1400px] mx-auto">
            <Outlet context={{ fetchSettings }} />
          </div>
        </main>
      </div>

      <SellerAdminChatBot isOpen={chatbotOpen} onClose={() => setChatbotOpen(false)} />
    </div>
  );
};

export default StoreDashboard;