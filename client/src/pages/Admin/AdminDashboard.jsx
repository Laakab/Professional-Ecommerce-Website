import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Menu,
  X,
  Bell,
  MessageSquare,
  LogOut,
  Settings,
  User,
  Grid,
  Calendar,
  Tag,
  Image,
  Layers,
  Gift,
  Megaphone,
  Palette,
  PlusSquare,
  Monitor,
  Sliders,
  Truck,
  ShoppingBag,
  Users,
  Mail
} from 'lucide-react';
import AdminSellerChatBot from '../../components/Chat/AdminSellerChatBot';

// Updated Sidebar Links with appropriate icons and absolute paths
const sidebarLinks = [
  { id: 1, name: 'Dashboard', icon: Grid, path: '/admin-dashboard' },
  { id: 2, name: 'Add Category', icon: Layers, path: '/admin-dashboard/add-category' },
  { id: 3, name: 'Category Table', icon: Tag, path: '/admin-dashboard/category-table' },
  { id: 4, name: 'Add Event', icon: Calendar, path: '/admin-dashboard/add-event' },
  { id: 20, name: 'Calendar', icon: Calendar, path: '/admin-dashboard/admin-calendar' },
  { id: 5, name: 'Event Table', icon: Calendar, path: '/admin-dashboard/event-table' },
  { id: 6, name: 'Add Offer', icon: Gift, path: '/admin-dashboard/add-offer' },
  { id: 7, name: 'Offer Table', icon: Tag, path: '/admin-dashboard/offer-table' },
  { id: 8, name: 'Add Ads', icon: Megaphone, path: '/admin-dashboard/add-ads' },
  { id: 9, name: 'Ads Table', icon: Image, path: '/admin-dashboard/ads-table' },
  { id: 10, name: 'Add Banner', icon: PlusSquare, path: '/admin-dashboard/add-banner' },
  { id: 11, name: 'Banner Table', icon: Image, path: '/admin-dashboard/banner-table' },
  { id: 12, name: 'Add Carousel', icon: Monitor, path: '/admin-dashboard/add-carousel' },
  { id: 13, name: 'Carousel Table', icon: Sliders, path: '/admin-dashboard/carousel-table' },
  { id: 14, name: 'Edit Profile', icon: Settings, path: '/admin-dashboard/edit-profile' },
  { id: 15, name: 'Profile', icon: User, path: '/admin-dashboard/profile' },
  { id: 16, name: 'Seller Requests', icon: ShoppingBag, path: '/admin-dashboard/seller-requests' },
  { id: 17, name: 'Delivery Requests', icon: Truck, path: '/admin-dashboard/delivery-requests' },
  { id: 18, name: 'User Management', icon: Users, path: '/admin-dashboard/user-management' },
  { id: 19, name: 'Dashboard Settings', icon: Settings, path: '/admin-dashboard/settings' },
  { id: 21, name: 'Feedback Table', icon: MessageSquare, path: '/admin-dashboard/feedback-table' },
  { id: 22, name: 'Contact Table', icon: Mail, path: '/admin-dashboard/contact-table' },
];

// Notification Center Component
const NotificationCenter = ({ isOpen, onClose }) => {
  const notifications = [
    { id: 1, title: 'New Order Received', message: 'Order #12345 has been placed', time: '5 min ago', unread: true },
    { id: 2, title: 'Payment Successful', message: 'Payment for order #12344 confirmed', time: '1 hour ago', unread: true },
    { id: 3, title: 'New Customer Registered', message: 'John Doe has registered', time: '2 hours ago', unread: false },
    { id: 4, title: 'Low Stock Alert', message: 'Product XYZ is running low', time: '5 hours ago', unread: false },
    { id: 5, title: 'System Update', message: 'System maintenance scheduled', time: '1 day ago', unread: false },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl z-50 border border-gray-200"
        >
          <div className="p-4 border-b border-gray-200">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-800">Notifications</h3>
              <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full">5 new</span>
            </div>
          </div>
          <div className="max-h-96 overflow-y-auto">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${notification.unread ? 'bg-blue-50' : ''
                  }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-medium text-gray-800">{notification.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                    <span className="text-xs text-gray-500 mt-2 block">{notification.time}</span>
                  </div>
                  {notification.unread && (
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="p-3 border-t border-gray-200">
            <button className="text-blue-600 hover:text-blue-800 text-sm font-medium w-full text-center">
              Mark all as read
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Removed mock chatbot definition


const AdminDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [chatbotOpen, setChatbotOpen] = useState(false);
  const user = JSON.parse(localStorage.getItem('user')) || {};
  const location = useLocation();
  const navigate = useNavigate();

  // Find active page name from sidebarLinks based on current path
  const activeLink = sidebarLinks.find(link => link.path === location.pathname) || sidebarLinks[0];
  const activePage = activeLink.name;

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleLogout = () => {
    // Add logout logic here
    console.log('Logging out...');
    navigate('/login');
  };

  // Responsive sidebar state
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: 0 }}
        animate={{
          width: sidebarOpen ? '260px' : '80px',
          transition: { duration: 0.3 }
        }}
        className="bg-gradient-to-b from-gray-900 to-gray-800 text-white h-screen fixed md:relative z-30 flex flex-col shadow-2xl"
      >
        {/* Sidebar Header */}
        <div className="p-6 flex-shrink-0">
          <div className="flex items-center justify-between">
            {sidebarOpen && (
              <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-2xl font-black tracking-tight"
              >
                ADMIN<span className="text-blue-400">PRO</span>
              </motion.h1>
            )}
            <button
              onClick={toggleSidebar}
              className="p-2 rounded-xl hover:bg-white/10 transition-colors"
            >
              {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Navigation Links - Scrollable Area */}
        <nav className="flex-1 mt-4 overflow-y-auto custom-scrollbar pb-24">
          <div className="px-3 space-y-1">
            {sidebarLinks.map((link) => (
              <NavLink
                key={link.id}
                to={link.path}
                className={({ isActive }) =>
                  `w-full flex items-center px-4 py-3 rounded-xl transition-all duration-200 group ${isActive
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                <div className="flex items-center justify-center w-8">
                  <link.icon size={22} className="flex-shrink-0" />
                </div>
                {sidebarOpen && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="ml-4 font-bold tracking-wide whitespace-nowrap"
                  >
                    {link.name}
                  </motion.span>
                )}
                {!sidebarOpen && (
                  <div className="absolute left-full ml-6 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                    {link.name}
                  </div>
                )}
              </NavLink>
            ))}
          </div>
        </nav>

        {/* Logout Button - Fixed at bottom */}
        <div className="p-6 border-t border-white/5 bg-gray-800/50 backdrop-blur-sm mt-auto">
          <button
            onClick={handleLogout}
            className={`flex items-center justify-center p-3 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-xl transition-all duration-200 group w-full ${!sidebarOpen ? 'px-0' : ''}`}
          >
            <div className="flex items-center justify-center w-8">
              <LogOut size={22} />
            </div>
            {sidebarOpen && (
              <span className="ml-4 font-bold tracking-wide">Logout</span>
            )}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Top Navigation */}
        <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-20">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">{activePage}</h2>
                <p className="text-gray-600 text-sm">Welcome back, {user.name || 'Admin'}</p>
              </div>

              <div className="flex items-center space-x-4">
                {/* Chatbot Toggle */}
                <button
                  onClick={() => setChatbotOpen(!chatbotOpen)}
                  className={`p-2.5 rounded-xl transition-all duration-300 relative group
                    ${chatbotOpen
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                      : 'bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-blue-600'
                    }`}
                >
                  <MessageSquare size={20} className="transition-transform group-hover:scale-110" />
                  {!chatbotOpen && (
                    <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-blue-500 rounded-full border-2 border-white flex items-center justify-center">
                      <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
                    </span>
                  )}
                </button>

                {/* Notification Center */}
                <div className="relative">
                  <button
                    onClick={() => setNotificationOpen(!notificationOpen)}
                    className="relative p-2 rounded-full hover:bg-gray-100"
                  >
                    <Bell size={22} className="text-gray-600" />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                  </button>
                  <NotificationCenter
                    isOpen={notificationOpen}
                    onClose={() => setNotificationOpen(false)}
                  />
                </div>

                {/* User Profile */}
                <div
                  onClick={() => navigate('/admin-dashboard/profile')}
                  className="flex items-center space-x-3 cursor-pointer p-1 hover:bg-gray-100 rounded-xl transition-all"
                >
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    {user.profileImage ? (
                      <img src={user.profileImage} alt="Profile" className="w-full h-full object-cover rounded-full" />
                    ) : (
                      <span className="text-white font-bold">{user.name?.charAt(0) || 'A'}</span>
                    )}
                  </div>
                  <div className="hidden md:block">
                    <p className="font-medium text-gray-800 leading-tight">{user.name || 'Admin User'}</p>
                    <p className="text-xs text-blue-600 font-bold uppercase">{user.role || 'Super Admin'}</p>
                    <p className="text-[10px] text-gray-500">{user.email || 'admin@example.com'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="p-6">
          <Outlet />
        </main>
      </div>

      {/* ChatBot */}
      {/* Admin Seller ChatBot */}
      <AdminSellerChatBot isOpen={chatbotOpen} onClose={() => setChatbotOpen(false)} />

      {/* Chatbot Toggle Button */}
      {!chatbotOpen && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          onClick={() => setChatbotOpen(true)}
          className="fixed bottom-6 right-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-shadow z-40"
        >
          <MessageSquare size={24} />
        </motion.button>
      )}

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default AdminDashboard;