import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Filter,
  X,
  Star,
  MapPin,
  CheckCircle,
  Users,
  Package,
  TrendingUp,
  ChevronDown,
  Grid,
  List,
  ExternalLink,
  Store,
  Clock,
  Award,
  Shield,
  Truck,
  RefreshCw
} from 'lucide-react';
import {
  FiShoppingBag,
  FiUserCheck,
  FiGrid,
  FiList,
  FiNavigation
} from 'react-icons/fi';
import {
  FaStore,
  FaRegStar,
  FaStarHalfAlt,
  FaCrown,
  FaFire,
  FaLeaf
} from 'react-icons/fa';

const Stores = () => {
  const [stores, setStores] = useState([]);
  const [filteredStores, setFilteredStores] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [minRating, setMinRating] = useState(0);
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const storesPerPage = 12;

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'electronics', label: 'Electronics' },
    { value: 'fashion', label: 'Fashion & Apparel' },
    { value: 'home', label: 'Home & Living' },
    { value: 'beauty', label: 'Beauty & Cosmetics' },
    { value: 'sports', label: 'Sports & Outdoors' },
    { value: 'food', label: 'Food & Beverage' },
    { value: 'books', label: 'Books & Media' },
    { value: 'art', label: 'Art & Crafts' }
  ];

  const locations = [
    { value: 'all', label: 'All Locations' },
    { value: 'us', label: 'United States' },
    { value: 'uk', label: 'United Kingdom' },
    { value: 'ca', label: 'Canada' },
    { value: 'au', label: 'Australia' },
    { value: 'eu', label: 'European Union' },
    { value: 'asia', label: 'Asia' }
  ];

  const ratings = [
    { value: 0, label: 'Any Rating' },
    { value: 3, label: '3+ Stars' },
    { value: 4, label: '4+ Stars' },
    { value: 4.5, label: '4.5+ Stars' }
  ];

  useEffect(() => {
    const fetchStores = async () => {
      setIsLoading(true);
      try {
        const response = await fetch('/api/seller/customized/all');
        if (response.ok) {
          const data = await response.json();
          const transformedStores = data.map(store => ({
            id: store.storeId,
            name: store.storeName || 'Unnamed Store',
            seller: store.sellerId?.name || 'Unknown Seller',
            category: store.categories?.[0]?.name || 'general',
            description: store.description || store.tagline || 'No description available',
            rating: store.rating || 4.5,
            reviewCount: 0,
            products: 0,
            location: 'us',
            verified: store.isVerified || false,
            featured: store.rating >= 4.5,
            badges: store.isVerified ? ['Verified'] : [],
            logo: store.logo || 'https://via.placeholder.com/200',
            banner: store.banner || 'https://via.placeholder.com/400',
            joinDate: store.createdAt || new Date().toISOString(),
            responseRate: '95%',
            primaryColor: store.primaryColor,
            secondaryColor: store.secondaryColor
          }));
          setStores(transformedStores);
          setFilteredStores(transformedStores);
        } else {
          setStores([]);
          setFilteredStores([]);
        }
      } catch (error) {
        setStores([]);
        setFilteredStores([]);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStores();
  }, []);

  const filteredAndSearchedStores = useMemo(() => {
    return stores.filter(store => {
      const matchesSearch = searchQuery === '' ||
        store.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        store.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        store.seller.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || store.category === selectedCategory;
      const matchesRating = store.rating >= minRating;
      const matchesLocation = selectedLocation === 'all' || store.location === selectedLocation;
      const matchesVerified = !verifiedOnly || store.verified;
      return matchesSearch && matchesCategory && matchesRating && matchesLocation && matchesVerified;
    });
  }, [stores, searchQuery, selectedCategory, minRating, selectedLocation, verifiedOnly]);

  useEffect(() => {
    setFilteredStores(filteredAndSearchedStores);
    setCurrentPage(1);
  }, [filteredAndSearchedStores]);

  const totalPages = Math.ceil(filteredStores.length / storesPerPage);
  const paginatedStores = useMemo(() => {
    const startIndex = (currentPage - 1) * storesPerPage;
    return filteredStores.slice(startIndex, startIndex + storesPerPage);
  }, [filteredStores, currentPage]);

  const handleFilterReset = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setMinRating(0);
    setSelectedLocation('all');
    setVerifiedOnly(false);
    setShowMobileFilters(false);
  };

  const getLocationLabel = (locationCode) => {
    const location = locations.find(loc => loc.value === locationCode);
    return location ? location.label : locationCode.toUpperCase();
  };

  const getCategoryLabel = (categoryCode) => {
    const category = categories.find(cat => cat.value === categoryCode);
    return category ? category.label : categoryCode;
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Premium Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-24 lg:pt-48 lg:pb-40">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50 opacity-70"></div>
          <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-blue-100/40 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-gradient-to-tr from-purple-100/40 to-transparent rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-sm font-semibold mb-8"
            >
              <TrendingUp size={16} />
              <span>Discover the Best Sellers</span>
            </motion.div>

            <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 tracking-tight mb-8">
              Explore Our Curated <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Global Stores</span>
            </h1>

            <p className="text-xl text-slate-600 mb-12 leading-relaxed max-w-2xl mx-auto">
              Connect with extraordinary artisans, innovative tech giants, and visionary fashion houses from across the globe.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <div className="relative w-full max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Find a store, category or seller..."
                  className="w-full pl-12 pr-6 py-4 bg-white rounded-2xl border border-slate-200 shadow-xl shadow-slate-200/50 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none"
                />
              </div>
              <button
                onClick={() => setShowMobileFilters(true)}
                className="lg:hidden w-full sm:w-auto px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center gap-3 active:scale-95 transition-transform"
              >
                <Filter size={20} />
                Filters
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="pb-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-8 max-w-5xl mx-auto">
            {[
              { label: 'Active Stores', value: stores.length, icon: Store },
              { label: 'Verified Sellers', value: stores.filter(s => s.verified).length, icon: CheckCircle },
              { label: 'Total Products', value: stores.reduce((acc, s) => acc + s.products, 0), icon: Package },
              { label: 'Avg Rating', value: '4.7 / 5', icon: Star },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * idx }}
                className="p-6 rounded-3xl bg-slate-50 border border-slate-100 text-center group hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all cursor-default"
              >
                <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center mx-auto mb-4 text-indigo-600 shadow-sm group-hover:scale-110 transition-transform">
                  <stat.icon size={22} />
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-1">{stat.value}</h4>
                <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-20 bg-slate-50/50 border-t border-slate-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12">

            {/* Sidebar Filters - Desktop */}
            <aside className="hidden lg:block w-72 shrink-0 space-y-10">
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <FiGrid className="text-indigo-600" />
                  Categories
                </h3>
                <div className="space-y-1">
                  {categories.map((cat) => (
                    <button
                      key={cat.value}
                      onClick={() => setSelectedCategory(cat.value)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all ${selectedCategory === cat.value
                          ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200'
                          : 'text-slate-600 hover:bg-white hover:shadow-sm'
                        }`}
                    >
                      <span className="font-semibold">{cat.label}</span>
                      {selectedCategory === cat.value && <ChevronDown className="-rotate-90 w-4 h-4" />}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <Star className="text-yellow-500 fill-yellow-500" size={18} />
                  Top Rated
                </h3>
                <div className="space-y-2">
                  {ratings.map((rating) => (
                    <button
                      key={rating.value}
                      onClick={() => setMinRating(rating.value)}
                      className={`w-full text-left px-4 py-3 rounded-xl transition-all ${minRating === rating.value
                          ? 'bg-white border-2 border-indigo-500 shadow-sm'
                          : 'bg-white/50 border border-slate-100 hover:border-slate-300'
                        }`}
                    >
                      <span className="text-sm font-bold text-slate-700">{rating.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-6">Security</h3>
                <label className="flex items-center group cursor-pointer p-4 rounded-2xl bg-white/50 border border-slate-100 hover:border-indigo-300 transition-all">
                  <input
                    type="checkbox"
                    checked={verifiedOnly}
                    onChange={(e) => setVerifiedOnly(e.target.checked)}
                    className="w-5 h-5 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
                  />
                  <div className="ml-4">
                    <p className="font-bold text-slate-900 text-sm">Verified Only</p>
                    <p className="text-[10px] text-slate-500">Only show vetted sellers</p>
                  </div>
                </label>
              </div>

              <button
                onClick={handleFilterReset}
                className="w-full py-4 text-slate-500 font-bold hover:text-slate-900 transition-colors border-t border-slate-200 pt-6"
              >
                Clear All Filters
              </button>
            </aside>

            {/* Content List Area */}
            <div className="flex-1">
              <div className="flex items-center justify-between mb-10">
                <div>
                  <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
                    {selectedCategory === 'all' ? 'Featured Stores' : getCategoryLabel(selectedCategory)}
                  </h2>
                  <p className="text-slate-500 mt-1">Found {filteredStores.length} stores matching your criteria</p>
                </div>

                <div className="flex items-center gap-2 p-1 bg-slate-200/50 rounded-xl">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    <Grid size={20} />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    <List size={20} />
                  </button>
                </div>
              </div>

              {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="bg-slate-200 animate-pulse rounded-3xl h-[450px]"></div>
                  ))}
                </div>
              ) : filteredStores.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
                  <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
                    <Search size={40} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">No Results Found</h3>
                  <p className="text-slate-500 mb-8 max-w-xs mx-auto">We couldn't find any stores matching your current filters. Try resetting them!</p>
                  <button
                    onClick={handleFilterReset}
                    className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <motion.div
                  layout
                  className={viewMode === 'grid'
                    ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
                    : "space-y-6"
                  }
                >
                  {paginatedStores.map((store) => (
                    <motion.div
                      layout
                      key={store.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className={`group bg-white rounded-[2rem] border border-slate-100 overflow-hidden hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500 ${viewMode === 'list' ? 'flex flex-col md:flex-row p-4 gap-6' : 'flex flex-col'
                        }`}
                    >
                      {/* Banner / Media */}
                      <div className={`relative overflow-hidden ${viewMode === 'list' ? 'w-full md:w-64 h-48 rounded-2xl' : 'h-52'}`}>
                        <img
                          src={store.banner}
                          alt={store.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent flex items-end p-4">
                          <div className="flex gap-2">
                            {store.verified && (
                              <span className="flex items-center gap-1 bg-white/20 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded-full border border-white/30">
                                <Shield size={10} />
                                VERIFIED
                              </span>
                            )}
                            {store.featured && (
                              <span className="flex items-center gap-1 bg-indigo-600/90 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-lg">
                                <Award size={10} />
                                FEATURED
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Content Area */}
                      <div className={`flex-1 p-6 ${viewMode === 'list' ? 'flex flex-col justify-between p-2' : ''}`}>
                        <div className="relative">
                          {/* Logo (for grid view) */}
                          {viewMode === 'grid' && (
                            <div className="absolute -top-16 right-0 w-20 h-20 rounded-2xl bg-white p-1 shadow-2xl border border-slate-50 overlow-hidden">
                              <img src={store.logo} alt="" className="w-full h-full object-cover rounded-xl" />
                            </div>
                          )}

                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors leading-tight truncate">
                              {store.name}
                            </h3>
                          </div>
                          <p className="text-sm font-semibold text-slate-400 mb-4">{store.seller}</p>
                          <p className="text-slate-600 text-sm mb-6 line-clamp-2 leading-relaxed h-10">
                            {store.description}
                          </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4 pt-6 border-t border-slate-50 mb-8">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center text-orange-500">
                              <Star size={14} fill="currentColor" />
                            </div>
                            <div>
                              <p className="text-xs font-bold text-slate-900">{store.rating}</p>
                              <p className="text-[10px] text-slate-400 uppercase font-black tracking-tighter">Rating</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-500">
                              <Package size={14} />
                            </div>
                            <div>
                              <p className="text-xs font-bold text-slate-900">{store.products}</p>
                              <p className="text-[10px] text-slate-400 uppercase font-black tracking-tighter">Products</p>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-4">
                          <motion.a
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            href={`/store/${store.id}`}
                            className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-2xl text-center text-sm transition-all shadow-xl shadow-slate-200"
                          >
                            Explore Store
                          </motion.a>
                          <button className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-900 hover:bg-indigo-600 hover:text-white transition-all">
                            <FiNavigation />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {/* Enhanced Pagination */}
              {filteredStores.length > storesPerPage && (
                <div className="mt-16 flex items-center justify-center gap-4">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    className="w-12 h-12 rounded-2xl border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-white hover:shadow-lg disabled:opacity-30 disabled:pointer-events-none transition-all"
                  >
                    <ChevronDown className="rotate-90" />
                  </button>

                  <div className="flex items-center gap-2">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(num => (
                      <button
                        key={num}
                        onClick={() => setCurrentPage(num)}
                        className={`w-12 h-12 rounded-2xl text-sm font-bold transition-all ${currentPage === num
                            ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-200'
                            : 'bg-white border border-slate-200 text-slate-400 hover:border-indigo-500 hover:text-indigo-600'
                          }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                    className="w-12 h-12 rounded-2xl border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-white hover:shadow-lg disabled:opacity-30 disabled:pointer-events-none transition-all"
                  >
                    <ChevronDown className="-rotate-90" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {showMobileFilters && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100]"
              onClick={() => setShowMobileFilters(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 w-full max-w-sm bg-white z-[101] shadow-2xl flex flex-col"
            >
              <div className="p-8 flex items-center justify-between border-b border-slate-100">
                <h3 className="text-2xl font-bold text-slate-900">Filters</h3>
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-900"
                >
                  <X />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-8 space-y-10 custom-scrollbar">
                <div>
                  <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-4">Category</h4>
                  <div className="grid grid-cols-1 gap-2">
                    {categories.map(cat => (
                      <button
                        key={cat.value}
                        onClick={() => setSelectedCategory(cat.value)}
                        className={`px-4 py-3 rounded-xl text-left font-bold transition-all ${selectedCategory === cat.value
                            ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200'
                            : 'bg-slate-50 text-slate-600'
                          }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-4">Min Rating</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {ratings.map(r => (
                      <button
                        key={r.value}
                        onClick={() => setMinRating(r.value)}
                        className={`px-4 py-3 rounded-xl font-bold text-center transition-all ${minRating === r.value
                            ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200'
                            : 'bg-slate-50 text-slate-600'
                          }`}
                      >
                        {r.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-4">Security</h4>
                  <label className="flex items-center p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <input
                      type="checkbox"
                      checked={verifiedOnly}
                      onChange={e => setVerifiedOnly(e.target.checked)}
                      className="w-6 h-6 text-indigo-600 rounded-lg border-slate-200"
                    />
                    <span className="ml-4 font-bold text-slate-900">Verified Sellers Only</span>
                  </label>
                </div>
              </div>
              <div className="p-8 border-t border-slate-100 flex gap-4">
                <button
                  onClick={handleFilterReset}
                  className="flex-1 py-4 border border-slate-200 text-slate-600 font-bold rounded-2xl"
                >
                  Reset
                </button>
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="flex-[2] py-4 bg-slate-900 text-white font-bold rounded-2xl shadow-xl shadow-slate-200"
                >
                  Show {filteredStores.length} Stores
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Stores;