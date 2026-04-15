import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Truck,
  Package,
  CheckCircle,
  Clock,
  MapPin,
  User,
  Settings,
  DollarSign,
  TrendingUp,
  Navigation,
  LogOut,
  Menu,
  X,
  Bell,
  Search,
  Edit
} from 'lucide-react';

const DeliverDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  const sidebarLinks = [
    { name: 'Dashboard', path: '/deliver-dashboard', icon: Truck, exact: true },
    { name: 'Assigned', path: '/deliver-dashboard/assigned', icon: Package },
    { name: 'History', path: '/deliver-dashboard/history', icon: CheckCircle },
    { name: 'Performance', path: '/deliver-dashboard/performance', icon: TrendingUp },
    { name: 'Route Plan', path: '/deliver-dashboard/route-planning', icon: Navigation },
    { name: 'Earnings', path: '/deliver-dashboard/earnings', icon: DollarSign },
    { name: 'Profile', path: '/deliver-dashboard/profile', icon: User },
    { name: 'Edit Profile', path: '/deliver-dashboard/edit-profile', icon: Edit },
    { name: 'Settings', path: '/deliver-dashboard/settings', icon: Settings },
  ];

  const activePage = sidebarLinks.find(link =>
    link.exact ? location.pathname === link.path : location.pathname.startsWith(link.path)
  ) || sidebarLinks[0];

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const handleLogout = () => {
    navigate('/login');
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) setSidebarOpen(false);
      else setSidebarOpen(true);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <AnimatePresence mode="wait">
        <motion.aside
          initial={false}
          animate={{
            width: sidebarOpen ? 280 : 80,
            x: 0
          }}
          className="bg-gray-900 text-white flex-shrink-0 relative z-30 flex flex-col transition-all duration-300 ease-in-out"
        >
          {/* Sidebar Header */}
          <div className="p-6 flex items-center justify-between">
            {sidebarOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-3"
              >
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                  <Truck size={24} className="text-white" />
                </div>
                <span className="font-black text-xl tracking-tight">DELIVER<span className="text-blue-500">PRO</span></span>
              </motion.div>
            )}
            <button
              onClick={toggleSidebar}
              className="p-2 rounded-lg hover:bg-gray-800 transition-colors"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            {sidebarLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.exact}
                className={({ isActive }) => `
                  flex items-center gap-4 px-4 py-3 rounded-xl font-bold transition-all duration-200
                  ${isActive
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'}
                `}
              >
                <link.icon size={22} className="flex-shrink-0" />
                {sidebarOpen && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="whitespace-nowrap"
                  >
                    {link.name}
                  </motion.span>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Footer / Logout */}
          <div className="p-4 border-t border-gray-800">
            <button
              onClick={handleLogout}
              className={`
                flex items-center gap-4 px-4 py-3 rounded-xl font-bold text-red-400 hover:bg-red-400/10 transition-all w-full
                ${!sidebarOpen && 'justify-center'}
              `}
            >
              <LogOut size={22} className="flex-shrink-0" />
              {sidebarOpen && <span>Logout</span>}
            </button>
          </div>
        </motion.aside>
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 h-20 flex-shrink-0 z-20">
          <div className="h-full px-8 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h2 className="text-2xl font-black text-gray-900 hidden sm:block">
                {activePage.name}
              </h2>
            </div>

            <div className="flex items-center gap-6">
              {/* Search Bar Placeholder */}
              <div className="hidden md:flex relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" size={20} />
                <input
                  type="text"
                  placeholder="Search deliveries..."
                  className="bg-gray-100 border-none rounded-2xl pl-12 pr-6 py-2.5 w-64 focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all outline-none"
                />
              </div>

              {/* Notifications */}
              <button className="relative p-2.5 bg-gray-100 rounded-2xl text-gray-600 hover:bg-gray-200 transition-colors">
                <Bell size={22} />
                <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
              </button>

              {/* Profile Wrapper */}
              <div className="flex items-center gap-3 pl-6 border-l border-gray-200">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-bold text-gray-900 leading-tight">
                    {JSON.parse(localStorage.getItem('user'))?.fullName || 'Delivery Partner'}
                  </p>
                  <p className="text-xs text-green-600 font-bold">Online</p>
                </div>
                <div
                  onClick={() => navigate('/deliver-dashboard/profile')}
                  className="w-11 h-11 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl flex items-center justify-center text-white font-bold shadow-lg shadow-blue-600/20 cursor-pointer overflow-hidden"
                >
                  {JSON.parse(localStorage.getItem('user'))?.profileImage ? (
                    <img
                      src={JSON.parse(localStorage.getItem('user'))?.profileImage}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User size={22} />
                  )}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content Section */}
        <main className="flex-1 overflow-y-auto p-8 bg-gray-50/50">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Mobile Sidebar Overlay */}
      {!sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-20 backdrop-blur-sm transition-opacity"
          onClick={() => setSidebarOpen(true)}
        ></div>
      )}
    </div>
  );
};

export default DeliverDashboard;