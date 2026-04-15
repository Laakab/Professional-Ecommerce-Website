import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  User,
  UserPlus,
  ShoppingCart,
  Menu,
  X,
  ChevronDown,
  Home,
  ShoppingBag,
  Info,
  Phone,
  Smartphone,
  Shirt,
  Watch,
  Footprints,
  LogOut,
  Settings,
  CreditCard,
  Sparkles,
  Tag,
  Megaphone,
  Layout
} from 'lucide-react';
import { FaReact } from 'react-icons/fa';
import logo from '../../../public/logo.png';
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const user = JSON.parse(localStorage.getItem('user'));
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const fetchCartCount = async () => {
      if (user) {
        try {
          const response = await fetch(`/api/cart/${user._id}`);
          const data = await response.json();
          if (data.success) {
            setCartCount(data.cartItems.length);
          }
        } catch (error) {
          console.error("Error fetching cart count:", error);
        }
      }
    };
    fetchCartCount();

    // Listen for cart updates (event bus approach if needed, or simple interval)
    const interval = setInterval(fetchCartCount, 5000); // Check every 5 seconds for simulation
    return () => clearInterval(interval);
  }, [user?._id]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    window.location.reload();
  };

  const navLinks = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Stores', href: '/stores', icon: ShoppingBag },
    {
      name: 'Categories',
      href: '#',
      icon: ShoppingBag,
      dropdown: [
        { name: 'Events', href: '/events', icon: Sparkles },
        { name: 'Offers', href: '/offers', icon: Tag },
        { name: 'Ads', href: '/ads', icon: Megaphone },
        { name: 'Banners', href: '/banners', icon: Layout }
      ]
    },
    { name: 'About', href: '/about', icon: Info },
    { name: 'Contact', href: '/contact', icon: Phone }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching for:', searchQuery);
    setIsSearchOpen(false);
    setSearchQuery('');
  };

  const menuVariants = {
    closed: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.2,
        ease: "easeInOut"
      }
    },
    open: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.2,
        ease: "easeInOut"
      }
    }
  };

  const dropdownVariants = {
    closed: {
      opacity: 0,
      y: -10,
      scale: 0.95,
      transition: {
        duration: 0.15
      }
    },
    open: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.2
      }
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-0 z-50 w-full bg-white/70 backdrop-blur-md shadow-lg border-b border-white/20"
    >
      {/* Animated Headline Banner */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 overflow-hidden">
        <motion.div
          animate={{ x: ['-100%', '100%'] }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="whitespace-nowrap py-2 text-white font-semibold text-sm md:text-base"
        >
          <span className="inline-block px-4">
            Upgrade Your Lifestyle Today ⚡ Premium Products at Unbeatable Prices 💎
          </span>
        </motion.div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">

          <Link to="/" className="flex items-center space-x-3 group">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
              className="flex items-center justify-center w-10 h-10 lg:w-12 lg:h-12 rounded-xl overflow-hidden"
            >
              <img src={logo} alt="MERNShop Logo" className="w-full h-full object-cover" />
            </motion.div>
            <div>
              <motion.h1
                whileHover={{ scale: 1.02 }}
                className="text-xl lg:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
              >
                Online-Marketplace
              </motion.h1>
              <p className="text-xs text-gray-500 hidden sm:block">Premium E-Commerce</p>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link, index) => (
              <div key={link.name} className="relative" onMouseLeave={() => link.dropdown && setIsCategoriesOpen(false)}>
                {link.dropdown ? (
                  <div onMouseEnter={() => setIsCategoriesOpen(true)}>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      className="flex items-center space-x-1 px-4 py-2.5 rounded-lg text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 font-medium"
                    >
                      <span>{link.name}</span>
                      <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isCategoriesOpen ? 'rotate-180' : ''}`} />
                    </motion.button>

                    <AnimatePresence>
                      {isCategoriesOpen && (
                        <motion.div
                          variants={dropdownVariants}
                          initial="closed"
                          animate="open"
                          exit="closed"
                          className="absolute left-0 top-full mt-1 w-56 bg-white rounded-xl shadow-2xl border border-gray-200 py-2 z-50"
                        >
                          {link.dropdown.map((item) => (
                            <Link
                              key={item.name}
                              to={item.href}
                              className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 group"
                              onClick={() => setIsCategoriesOpen(false)}
                            >
                              <item.icon className="w-4 h-4 text-gray-400 group-hover:text-blue-500" />
                              <span className="text-sm">{item.name}</span>
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    to={link.href}
                    className="flex items-center space-x-1 px-4 py-2.5 rounded-lg text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 font-medium"
                  >
                    <link.icon className="w-4 h-4" />
                    <span>{link.name}</span>
                  </Link>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center space-x-3 sm:space-x-4">

            {user ? (
              <div className="relative ml-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center space-x-2 p-1 pr-3 rounded-full border border-gray-200 hover:shadow-md transition-all duration-200 bg-white"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-sm">
                    {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <span className="text-sm font-medium text-gray-700 hidden sm:block max-w-[100px] truncate">
                    {user.name || 'User'}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${isProfileOpen ? 'rotate-180' : ''}`} />
                </motion.button>

                <AnimatePresence>
                  {isProfileOpen && (
                    <motion.div
                      variants={dropdownVariants}
                      initial="closed"
                      animate="open"
                      exit="closed"
                      className="absolute right-0 top-full mt-6 w-50 bg-white/70 backdrop-blur-md rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50  ring-opacity-5"
                    >
                      {/* Header Section */}
                      <div className="px-6 py-4 bg-gradient-to-r from-blue-50 to-purple-50 border-b border-gray-100">
                        <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-1">
                          {user.role || 'Customer'}
                        </p>
                        <h3 className="text-gray-900 font-bold text-lg truncate">{user.name}</h3>
                        <p className="text-gray-500 text-sm truncate">{user.email}</p>
                      </div>

                      {/* Menu Items */}
                      <div className="py-2">
                        <Link to="/profile" className="flex items-center space-x-3 px-6 py-3 text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors">
                          <User className="w-5 h-5" />
                          <span className="font-medium">My Profile</span>
                        </Link>
                        <Link to="/orders" className="flex items-center space-x-3 px-6 py-3 text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors">
                          <ShoppingBag className="w-5 h-5" />
                          <span className="font-medium">My Orders</span>
                        </Link>
                        <Link to="/settings" className="flex items-center space-x-3 px-6 py-3 text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors">
                          <Settings className="w-5 h-5" />
                          <span className="font-medium">Settings</span>
                        </Link>
                      </div>

                      {/* Footer Section */}
                      <div className="border-t border-gray-100 p-2">
                        <button
                          onClick={handleLogout}
                          className="flex items-center justify-center space-x-2 w-full px-4 py-2.5 text-red-600 bg-red-50 hover:bg-red-100 rounded-xl transition-colors font-medium"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="hidden sm:flex items-center space-x-2">
                <Link to="/login">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                  >
                    <User className="w-5 h-5 text-gray-600" />
                    <span className="text-gray-700 font-medium">Login</span>
                  </motion.div>
                </Link>

                <Link to="/register">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-200"
                  >
                    <UserPlus className="w-5 h-5" />
                    <span className="font-medium">Sign Up</span>
                  </motion.div>
                </Link>
              </div>
            )}

            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
              aria-label="Menu"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 text-gray-700" />
              ) : (
                <Menu className="w-6 h-6 text-gray-700" />
              )}
            </motion.button>
          </div>
        </div>

        <AnimatePresence>
          {isSearchOpen && !user && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="lg:hidden py-4 border-t border-gray-200"
            >
              <form onSubmit={handleSearch} className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
                  autoFocus
                />
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="lg:hidden overflow-hidden bg-white"
            >
              <div className="py-4 border-t border-gray-200">
                <div className="space-y-1">
                  {navLinks.map((link) => (
                    <div key={link.name}>
                      {link.dropdown ? (
                        <div className="border-b border-gray-100">
                          <button
                            onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
                            className="flex items-center justify-between w-full px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-colors duration-200"
                          >
                            <div className="flex items-center space-x-3">
                              <link.icon className="w-5 h-5" />
                              <span className="font-medium">{link.name}</span>
                            </div>
                            <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isCategoriesOpen ? 'rotate-180' : ''}`} />
                          </button>

                          <AnimatePresence>
                            {isCategoriesOpen && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="overflow-hidden bg-gray-50"
                              >
                                <div className="py-2">
                                  {link.dropdown.map((item) => (
                                    <Link
                                      key={item.name}
                                      to={item.href}
                                      className="flex items-center space-x-3 px-8 py-2.5 text-gray-600 hover:text-blue-600 hover:bg-white transition-colors duration-200"
                                      onClick={() => {
                                        setIsMenuOpen(false);
                                        setIsCategoriesOpen(false);
                                      }}
                                    >
                                      <item.icon className="w-4 h-4" />
                                      <span>{item.name}</span>
                                    </Link>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <Link
                          to={link.href}
                          className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-colors duration-200 border-b border-gray-100"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          <link.icon className="w-5 h-5" />
                          <span className="font-medium">{link.name}</span>
                        </Link>
                      )}
                    </div>
                  ))}
                </div>

                <div className="flex flex-col space-y-2 px-4 pt-6">
                  {user ? (
                    <button
                      onClick={handleLogout}
                      className="flex items-center justify-center space-x-2 py-3 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors duration-200 font-medium"
                    >
                      <LogOut className="w-5 h-5" />
                      <span>Sign Out</span>
                    </button>
                  ) : (
                    <>
                      <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                        <motion.div
                          whileTap={{ scale: 0.98 }}
                          className="flex items-center justify-center space-x-2 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                        >
                          <User className="w-5 h-5 text-gray-600" />
                          <span className="text-gray-700 font-medium">Login</span>
                        </motion.div>
                      </Link>

                      <Link to="/register" onClick={() => setIsMenuOpen(false)}>
                        <motion.div
                          whileTap={{ scale: 0.98 }}
                          className="flex items-center justify-center space-x-2 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-200"
                        >
                          <UserPlus className="w-5 h-5" />
                          <span className="font-medium">Sign Up</span>
                        </motion.div>
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Header;