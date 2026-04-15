import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  Star,
  Filter,
  X,
  Heart,
  Eye,
  ShoppingCart,
  Tag,
  Percent,
  Calendar,
  Clock,
  Award,
  Truck,
  Shield,
  CheckCircle,
  TrendingUp,
  Sparkles,
  Package,
  ThumbsUp,
  Mail,
  Smartphone,
  Play,
  Pause,
  RefreshCw,
  TrendingDown,
  Zap,
  Crown,
  TrendingUp as Fire,
  Check,
  ChevronDown,
  Menu,
  Grid,
  List,
  StarHalf,
  MessageCircle,
  Download,
  Users,
  Gift,
  Bell,
  ShieldCheck,
  Headphones,
  Globe,
  CreditCard,
  Smartphone as Phone,
  Tablet,
  Monitor,
  Tv,
  Store
} from 'lucide-react';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [minRating, setMinRating] = useState(0);
  const [inStock, setInStock] = useState(false);
  const [hasDiscount, setHasDiscount] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  const [wishlist, setWishlist] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [activeTab, setActiveTab] = useState('featured');
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [flashSaleTime, setFlashSaleTime] = useState(7200);
  const [brandIndex, setBrandIndex] = useState(0);
  const [products, setProducts] = useState([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [carouselItems, setCarouselItems] = useState([]);
  const [events, setEvents] = useState([]);
  const [isLoadingLandingData, setIsLoadingLandingData] = useState(true);
  const [columnsPerRow, setColumnsPerRow] = useState(4);
  const navigate = useNavigate();

  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });
  const offersRef = useRef(null);
  const offersInView = useInView(offersRef, { once: true });
  const testimonialsRef = useRef(null);
  const testimonialsInView = useInView(testimonialsRef, { once: true });



  const categories = [
    { id: 'all', name: 'All Products', icon: '🛒', count: 285 },
    { id: 'electronics', name: 'Electronics', icon: '💻', count: 89 },
    { id: 'fashion', name: 'Fashion', icon: '👕', count: 76 },
    { id: 'home', name: 'Home & Garden', icon: '🏠', count: 54 },
    { id: 'beauty', name: 'Beauty', icon: '💄', count: 42 },
    { id: 'sports', name: 'Sports', icon: '⚽', count: 38 },
    { id: 'books', name: 'Books & Media', icon: '📚', count: 31 },
    { id: 'toys', name: 'Toys & Games', icon: '🎮', count: 27 }
  ];


  const featuredProducts = useMemo(() => products.filter(p => p.isFeatured), [products]);
  const bestSellers = useMemo(() => products.filter(p => p.isBestseller).sort((a, b) => b.reviews - a.reviews), [products]);
  const newArrivals = useMemo(() => products.filter(p => p.isNew), [products]);
  const topRated = useMemo(() => [...products].sort((a, b) => b.rating - a.rating).slice(0, 6), [products]);

  const brands = [
    { id: 1, name: "Apple", logo: "🍎", color: "bg-gray-900" },
    { id: 2, name: "Samsung", logo: "📱", color: "bg-blue-600" },
    { id: 3, name: "Nike", logo: "✓", color: "bg-black" },
    { id: 4, name: "Sony", logo: "🎮", color: "bg-black" },
    { id: 5, name: "Adidas", logo: "👟", color: "bg-black" },
    { id: 6, name: "Microsoft", logo: "🪟", color: "bg-blue-700" },
    { id: 7, name: "LG", logo: "📺", color: "bg-red-600" },
    { id: 8, name: "Bose", logo: "🎧", color: "bg-black" }
  ];

  const testimonials = [
    { id: 1, name: "Sarah Johnson", role: "Verified Buyer", rating: 5, comment: "Excellent service and fast delivery! The product quality exceeded my expectations.", avatar: "👩", date: "2 days ago" },
    { id: 2, name: "Michael Chen", role: "Premium Member", rating: 5, comment: "Best shopping experience ever. Customer support was incredibly helpful.", avatar: "👨", date: "1 week ago" },
    { id: 3, name: "Emma Wilson", role: "Frequent Shopper", rating: 4, comment: "Great prices and excellent selection. Will definitely shop again!", avatar: "👩", date: "3 days ago" },
    { id: 4, name: "David Brown", role: "First-time Buyer", rating: 5, comment: "Smooth transaction and perfect packaging. Highly recommended!", avatar: "👨", date: "2 weeks ago" }
  ];

  const benefits = [
    { id: 1, title: "Free Shipping", description: "On orders over $50", icon: Truck, color: "text-blue-600", bg: "bg-blue-50" },
    { id: 2, title: "Secure Payment", description: "100% safe & encrypted", icon: ShieldCheck, color: "text-green-600", bg: "bg-green-50" },
    { id: 3, title: "Quality Products", description: "Premium brands only", icon: Award, color: "text-purple-600", bg: "bg-purple-50" },
    { id: 4, title: "24/7 Support", description: "Always here to help", icon: Headphones, color: "text-orange-600", bg: "bg-orange-50" },
    { id: 5, title: "Easy Returns", description: "30-day return policy", icon: RefreshCw, color: "text-red-600", bg: "bg-red-50" },
    { id: 6, title: "Global Delivery", description: "Worldwide shipping", icon: Globe, color: "text-cyan-600", bg: "bg-cyan-50" }
  ];

  const filteredProducts = useMemo(() => products.filter(product => {
    if (selectedCategory !== 'all' && product.category !== selectedCategory) return false;
    if (product.price < priceRange[0] || product.price > priceRange[1]) return false;
    if (product.rating < minRating) return false;
    if (inStock && !product.inStock) return false;
    if (hasDiscount && product.discount === 0) return false;
    return true;
  }), [products, selectedCategory, priceRange, minRating, inStock, hasDiscount]);

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    let interval;
    if (autoPlay) {
      interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % carouselItems.length);
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [autoPlay, carouselItems.length]);

  useEffect(() => {
    const fetchLandingData = async () => {
      try {
        setIsLoadingLandingData(true);
        const response = await fetch('/api/auth/landing-data');
        if (response.ok) {
          const data = await response.json();

          const normalizedCarousels = data.carousels.length > 0 ? data.carousels.map(c => ({
            id: c._id,
            title: c.title,
            subtitle: c.subtitle,
            image: getImageUrl(c.image),
            buttonText: c.ctaButtonText || "Shop Now",
            color: c.backgroundColor || "from-blue-500 to-cyan-600",
            badge: c.status === "active" ? "Active" : "Exclusive"
          })) : [
            {
              id: 'default-1',
              title: "Summer Collection 2024",
              subtitle: "Discover the latest fashion trends with exclusive discounts",
              image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80",
              buttonText: "Shop Collection",
              color: "from-pink-500 to-rose-600",
              badge: "New Arrival"
            },
            {
              id: 'default-2',
              title: "Premium Electronics Sale",
              subtitle: "Up to 40% OFF on top brands - Limited time offer",
              image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1600&q=80",
              buttonText: "Explore Deals",
              color: "from-blue-500 to-cyan-600",
              badge: "Hot Deal"
            }
          ];

          const normalizedEvents = data.events.map(e => ({
            id: e._id,
            title: e.title,
            description: e.description,
            startDate: new Date(e.startDate).toLocaleDateString(),
            endDate: new Date(e.endDate).toLocaleDateString(),
            status: e.status,
            image: getImageUrl(e.image),
            discount: e.discount || 0
          }));

          setCarouselItems(normalizedCarousels);
          setEvents(normalizedEvents);
        } else {
          // Fallback if API fails
          setCarouselItems([
            {
              id: 'default-1',
              title: "Summer Collection 2024",
              subtitle: "Discover the latest fashion trends with exclusive discounts",
              image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80",
              buttonText: "Shop Collection",
              color: "from-pink-500 to-rose-600",
              badge: "New Arrival"
            }
          ]);
        }
      } catch (error) {
        console.error("Error fetching landing data:", error);
      } finally {
        setIsLoadingLandingData(false);
      }
    };

    const fetchProducts = async () => {
      try {
        setIsLoadingProducts(true);
        const response = await fetch('/api/seller/products');
        if (response.ok) {
          const data = await response.json();
          const normalizedProducts = data.map(p => ({
            id: p._id,
            name: p.name,
            category: p.category,
            price: p.price,
            discount: p.discountPrice ? Math.round(((p.price - p.discountPrice) / p.price) * 100) : 0,
            rating: 4.5,
            reviews: 0,
            inStock: p.stock > 0,
            isFeatured: p.isFeatured,
            isBestseller: false,
            isNew: true,
            tags: p.isFeatured ? ["Featured"] : [],
            image: p.thumbnail ? p.thumbnail : "https://via.placeholder.com/400",
            brand: p.brand || "Generic",
            storeId: p.storeId
          }));
          setProducts(normalizedProducts);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setIsLoadingProducts(false);
      }
    };

    fetchLandingData();
    fetchProducts();
  }, []);

  const getImageUrl = (path) => {
    if (!path) return "https://via.placeholder.com/800";
    if (path.startsWith('http')) return path;
    const baseUrl = window.location.origin.replace('5173', '5000');
    return `${baseUrl}${path.startsWith('/') ? '' : '/'}${path}`;
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setFlashSaleTime(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const brandInterval = setInterval(() => {
      setBrandIndex(prev => (prev + 1) % brands.length);
    }, 3000);
    return () => clearInterval(brandInterval);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % carouselItems.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + carouselItems.length) % carouselItems.length);

  const getGridColumns = () => {
    const colMap = {
      2: 'xl:grid-cols-2',
      4: 'xl:grid-cols-4',
      6: 'xl:grid-cols-6',
      8: 'xl:grid-cols-8',
      10: 'xl:grid-cols-10'
    };
    return `grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 ${colMap[columnsPerRow] || 'xl:grid-cols-4'} ${columnsPerRow >= 8 ? 'gap-2' : 'gap-6'}`;
  };

  const addToCart = async (productId) => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      const response = await fetch('/api/cart/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          customerId: user._id,
          productId: productId,
          quantity: 1
        }),
      });

      if (response.ok) {
        navigate('/cart');
      } else {
        console.error("Failed to add to cart");
      }
    } catch (error) {
      console.error("Error adding to cart:", error);
    }
  };

  const toggleWishlist = (productId) => setWishlist(prev =>
    prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
  );

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      setEmailError('Email is required');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError('Please enter a valid email');
      return;
    }
    setEmailError('');
    setEmail('');
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= Math.floor(rating)) {
        stars.push(<Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />);
      } else if (i === Math.ceil(rating) && !Number.isInteger(rating)) {
        stars.push(<StarHalf key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />);
      } else {
        stars.push(<Star key={i} className="w-4 h-4 text-gray-300" />);
      }
    }
    return stars;
  };

  const productTabs = [
    { id: 'featured', label: 'Featured', icon: Sparkles, count: featuredProducts.length },
    { id: 'bestsellers', label: 'Best Sellers', icon: Crown, count: bestSellers.length },
    { id: 'new', label: 'New Arrivals', icon: Zap, count: newArrivals.length },
    { id: 'rated', label: 'Top Rated', icon: TrendingUp, count: topRated.length }
  ];

  const getTabProducts = () => {
    switch (activeTab) {
      case 'bestsellers': return bestSellers;
      case 'new': return newArrivals;
      case 'rated': return topRated;
      default: return featuredProducts;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setShowFilters(false)}
          />
        )}
      </AnimatePresence>

      <div className=" mx-auto px-4 sm:px-6 lg:px-8 py-6">

        {/* Category Showcase Section */}
        <div className="mb-2">
          {/* <h2 className="text-2xl font-bold text-gray-900 mb-">Shop by Category</h2> */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex flex-col items-center justify-center p-1 rounded-xl border-2 transition-all ${selectedCategory === category.id
                  ? 'border-blue-500 bg-blue-50 shadow-sm'
                  : 'border-gray-200 bg-white hover:border-blue-300 hover:shadow-sm'
                  }`}
              >
                <span className="text-3xl mb-2">{category.icon}</span>
                <span className="font-medium text-sm text-center mb-1">{category.name}</span>
                <span className="text-xs text-gray-500">{category.count} items</span>
              </motion.button>
            ))}
          </div>
        </div>


        {/* Featured Products Section */}
        {/* <div className="mb-8 bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between">
              <div className="flex items-center mb-4 lg:mb-0">
                <Sparkles className="w-6 h-6 text-purple-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Featured Products</h2>
              </div>

              <div className="flex overflow-x-auto space-x-1 pb-2 lg:pb-0">
                {productTabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${activeTab === tab.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                  >
                    <tab.icon className="w-4 h-4 mr-2" />
                    {tab.label}
                    <span className="ml-2 px-2 py-0.5 text-xs rounded-full bg-white bg-opacity-20">
                      {tab.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {getTabProducts().slice(0, 8).map((product) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div className="relative h-48">
                    <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${product.image})` }} />
                    <button
                      onClick={() => toggleWishlist(product.id)}
                      className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow"
                    >
                      <Heart className={`w-5 h-5 ${wishlist.includes(product.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'
                        }`} />
                    </button>
                    {product.discount > 0 && (
                      <div className="absolute top-3 left-3 px-2 py-1 bg-red-500 text-white text-xs font-bold rounded">
                        -{product.discount}%
                      </div>
                    )}
                    {product.isNew && (
                      <div className="absolute top-3 left-12 px-2 py-1 bg-blue-500 text-white text-xs font-bold rounded">
                        NEW
                      </div>
                    )}
                  </div>

                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-gray-900 line-clamp-1">{product.name}</h3>
                      <span className="text-xs px-2 py-1 bg-gray-100 rounded">{product.brand}</span>
                    </div>

                    <div className="flex items-center mb-3">
                      <div className="flex mr-2">{renderStars(product.rating)}</div>
                      <span className="text-sm text-gray-500">({product.reviews})</span>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <span className="text-xl font-bold text-gray-900">
                          ${(product.price * (1 - product.discount / 100)).toFixed(2)}
                        </span>
                        {product.discount > 0 && (
                          <span className="ml-2 text-sm text-gray-500 line-through">
                            ${product.price.toFixed(2)}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={() => addToCart(product.id)}
                        disabled={!product.inStock}
                        className={`flex-1 py-2 rounded-lg font-medium transition-colors flex items-center justify-center ${product.inStock
                          ? 'bg-blue-600 hover:bg-blue-700 text-white'
                          : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                          }`}
                      >
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        {product.inStock ? 'AddToCart' : 'Out of Stock'}
                      </motion.button>
                      <button
                        onClick={() => navigate(`/view-product/${product.id}`)}
                        className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center"
                        title="ViewProduct"
                      >
                        <Eye className="w-5 h-5 text-gray-600 mr-1" />
                        <span className="text-sm font-medium">ViewProduct</span>
                      </button>
                      {product.storeId && (
                        <button
                          title="Visit Store"
                          onClick={() => navigate(`/store/${product.storeId}`)}
                          className="p-2 border border-gray-300 rounded-lg hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600 transition-colors"
                        >
                          <Store className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div> */}

        {/* Product & Filter Section */}
        <div className="bg-white rounded-2xl mb-8 shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between">
              <div className="flex items-center mb-4 lg:mb-0">
                <ShoppingBag className="w-6 h-6 text-gray-700 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">All Products</h2>
                <span className="ml-3 px-3 py-1 bg-gray-100 rounded-full text-sm">
                  {filteredProducts.length} products found
                </span>
              </div>

              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setShowFilters(true)}
                  className="lg:hidden px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium flex items-center"
                >
                  <Filter className="w-4 h-4 mr-2" />
                  Filters
                </button>

                <div className="hidden lg:flex items-center space-x-4">
                  <div className="flex items-center">
                    <label className="text-sm text-gray-600 mr-2">Columns:</label>
                    <select
                      value={columnsPerRow}
                      onChange={(e) => setColumnsPerRow(Number(e.target.value))}
                      className="px-2 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    >
                      <option value={2}>2</option>
                      <option value={4}>4</option>
                      <option value={6}>6</option>
                      <option value={8}>8</option>
                      <option value={10}>10</option>
                    </select>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 rounded ${viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`}
                    >
                      <Grid className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 rounded ${viewMode === 'list' ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`}
                    >
                      <List className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex">
            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ x: -300 }}
                  animate={{ x: 0 }}
                  exit={{ x: -300 }}
                  transition={{ type: "tween" }}
                  className="fixed lg:relative inset-y-0 left-0 w-64 bg-white z-50 lg:z-auto lg:w-64 border-r border-gray-200 overflow-y-auto"
                >
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="font-bold text-lg">Filters</h3>
                      <button
                        onClick={() => setShowFilters(false)}
                        className="lg:hidden p-2 hover:bg-gray-100 rounded"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <h4 className="font-medium text-gray-700 mb-3">Price Range</h4>
                        <div className="px-2">
                          <input
                            type="range"
                            min="0"
                            max="10000"
                            step="50"
                            value={priceRange[1]}
                            onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                            className="w-full"
                          />
                          <div className="flex justify-between text-sm text-gray-600 mt-2">
                            <span>${priceRange[0]}</span>
                            <span>${priceRange[1]}</span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium text-gray-700 mb-3">Minimum Rating</h4>
                        <div className="space-y-2">
                          {[0, 3, 4, 4.5].map((rating) => (
                            <button
                              key={rating}
                              onClick={() => setMinRating(rating)}
                              className={`flex items-center w-full p-2 rounded ${minRating === rating ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'
                                }`}
                            >
                              {rating === 0 ? (
                                <span className="text-sm">Any rating</span>
                              ) : (
                                <>
                                  <div className="flex mr-2">{renderStars(rating)}</div>
                                  <span className="text-sm">& above</span>
                                </>
                              )}
                              {minRating === rating && <Check className="w-4 h-4 ml-auto" />}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center">
                          <input
                            type="checkbox"
                            id="inStock"
                            checked={inStock}
                            onChange={(e) => setInStock(e.target.checked)}
                            className="w-4 h-4 text-blue-600 rounded"
                          />
                          <label htmlFor="inStock" className="ml-2 text-sm text-gray-700">
                            In stock only
                          </label>
                        </div>
                        <div className="flex items-center">
                          <input
                            type="checkbox"
                            id="hasDiscount"
                            checked={hasDiscount}
                            onChange={(e) => setHasDiscount(e.target.checked)}
                            className="w-4 h-4 text-blue-600 rounded"
                          />
                          <label htmlFor="hasDiscount" className="ml-2 text-sm text-gray-700">
                            Discounted items only
                          </label>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          setSelectedCategory('all');
                          setPriceRange([0, 10000]);
                          setMinRating(0);
                          setInStock(false);
                          setHasDiscount(false);
                        }}
                        className="w-full py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        Clear all filters
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex-1">
              {filteredProducts.length === 0 ? (
                <div className="p-12 text-center">
                  <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
                  <p className="text-gray-500 mb-4">Try adjusting your filters</p>
                  <button
                    onClick={() => {
                      setSelectedCategory('all');
                      setPriceRange([0, 10000]);
                      setMinRating(0);
                      setInStock(false);
                      setHasDiscount(false);
                    }}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className={`p-6 ${viewMode === 'grid' ? getGridColumns() : 'space-y-4'}`}>
                  {filteredProducts.map((product) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      whileHover={{ y: -4 }}
                      className={`bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow ${viewMode === 'list' ? 'flex' : ''
                        }`}
                    >
                      <div className={`relative ${viewMode === 'list' ? 'w-40 h-40 flex-shrink-0' :
                        columnsPerRow >= 8 ? 'h-32' : columnsPerRow >= 6 ? 'h-40' : 'h-48'
                        }`}>
                        <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${product.image})` }} />
                        <button
                          onClick={() => toggleWishlist(product.id)}
                          className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow"
                        >
                          <Heart className={`w-5 h-5 ${wishlist.includes(product.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'
                            }`} />
                        </button>
                        {product.discount > 0 && (
                          <div className="absolute top-3 left-3 px-2 py-1 bg-red-500 text-white text-xs font-bold rounded">
                            -{product.discount}%
                          </div>
                        )}
                        {product.isNew && (
                          <div className="absolute top-3 left-12 px-2 py-1 bg-blue-500 text-white text-xs font-bold rounded">
                            NEW
                          </div>
                        )}
                      </div>

                      <div className={`${columnsPerRow >= 8 ? 'p-1.5' : columnsPerRow > 4 ? 'p-2' : 'p-4'} ${viewMode === 'list' ? 'flex-1' : ''}`}>
                        <div className="flex justify-between items-start mb-1">
                          <h3 className={`font-bold text-gray-900 line-clamp-1 ${columnsPerRow >= 8 ? 'text-[10px]' : columnsPerRow > 6 ? 'text-xs' : 'text-sm'}`}>{product.name}</h3>
                          {columnsPerRow <= 6 && (
                            <span className="text-[10px] px-1 py-0.5 bg-gray-100 rounded">{product.brand}</span>
                          )}
                        </div>

                        {columnsPerRow < 10 && (
                          <div className="flex items-center mb-2">
                            <div className="flex mr-1">{renderStars(product.rating)}</div>
                            {columnsPerRow <= 8 && (
                              <span className="text-[10px] text-gray-500">({product.reviews})</span>
                            )}
                          </div>
                        )}

                        <div className={`flex items-center justify-between ${columnsPerRow >= 8 ? 'mb-2' : 'mb-4'}`}>
                          <div>
                            <span className={`font-bold text-gray-900 ${columnsPerRow >= 8 ? 'text-xs' : columnsPerRow > 6 ? 'text-sm' : 'text-xl'}`}>
                              ${(product.price * (1 - product.discount / 100)).toFixed(2)}
                            </span>
                            {product.discount > 0 && columnsPerRow <= 6 && (
                              <span className="ml-2 text-xs text-gray-500 line-through">
                                ${product.price.toFixed(2)}
                              </span>
                            )}
                          </div>
                          {columnsPerRow <= 6 && (
                            <div className="flex space-x-1">
                              {product.tags.map(tag => (
                                <span key={tag} className="text-[10px] px-1 py-0.5 bg-blue-100 text-blue-800 rounded">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="flex space-x-1">
                          <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={() => addToCart(product.id)}
                            disabled={!product.inStock}
                            title={product.inStock ? 'Add to Cart' : 'Out of Stock'}
                            className={`flex-1 py-2 rounded-lg font-medium transition-colors flex items-center justify-center ${product.inStock
                              ? 'bg-blue-600 hover:bg-blue-700 text-white'
                              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                              } ${columnsPerRow > 4 ? 'p-1' : 'p-2'}`}
                          >
                            <ShoppingCart className={`${columnsPerRow > 6 ? 'w-3 h-3' : 'w-4 h-4'} ${columnsPerRow <= 6 ? 'mr-1' : ''}`} />
                            {columnsPerRow <= 6 && (
                              <span className={columnsPerRow > 4 ? 'text-[10px]' : 'text-xs'}>
                                {product.inStock ? 'Add' : 'Empty'}
                              </span>
                            )}
                          </motion.button>
                          <button
                            onClick={() => navigate(`/view-product/${product.id}`)}
                            className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center justify-center"
                            title="View"
                          >
                            <Eye className={columnsPerRow > 6 ? 'w-3 h-3' : 'w-4 h-4'} />
                          </button>
                          {product.storeId && (
                            <button
                              title="Store"
                              onClick={() => navigate(`/store/${product.storeId}`)}
                              className="p-2 border border-gray-300 rounded-lg hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600 transition-colors flex items-center justify-center"
                            >
                              <Store className={columnsPerRow > 6 ? 'w-3 h-3' : 'w-4 h-4'} />
                            </button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Hero Carousel Section */}
        {carouselItems.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative h-64 sm:h-80 md:h-96 lg:h-[500px] rounded-2xl overflow-hidden mb-8 shadow-xl"
          >
            {carouselItems.map((item, index) => (
              <AnimatePresence key={item.id}>
                {index === currentSlide && (
                  <motion.div
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.5 }}
                    className={`absolute inset-0 bg-gradient-to-r ${item.color}`}
                  >
                    <div className="absolute inset-0 bg-black bg-opacity-40" />
                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${item.image})` }} />

                    <div className="relative z-10 h-full flex items-center px-8 sm:px-12 md:px-16 lg:px-20">
                      <div className="max-w-2xl">
                        <motion.span
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2 }}
                          className="inline-block px-4 py-1 bg-white bg-opacity-20 backdrop-blur-sm text-white text-sm rounded-full mb-4"
                        >
                          {item.badge}
                        </motion.span>
                        <motion.h1
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3 }}
                          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
                        >
                          {item.title}
                        </motion.h1>
                        <motion.p
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.4 }}
                          className="text-lg sm:text-xl text-gray-200 mb-8 max-w-lg"
                        >
                          {item.subtitle}
                        </motion.p>
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.5 }}
                          className="flex flex-col sm:flex-row gap-4"
                        >
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-3 bg-white text-gray-900 font-semibold rounded-full hover:bg-gray-100 transition-colors shadow-lg"
                          >
                            {item.buttonText}
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:bg-opacity-10 transition-colors"
                          >
                            Learn More
                          </motion.button>
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            ))}

            <button onClick={prevSlide} className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 sm:p-3 rounded-full backdrop-blur-sm">
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <button onClick={nextSlide} className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 sm:p-3 rounded-full backdrop-blur-sm">
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {carouselItems.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all ${index === currentSlide ? 'bg-white w-6 sm:w-8' : 'bg-white bg-opacity-50'}`}
                />
              ))}
            </div>

            <button
              onClick={() => setAutoPlay(!autoPlay)}
              className="absolute bottom-4 right-4 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full backdrop-blur-sm"
            >
              {autoPlay ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            </button>
          </motion.div>
        )}

        {/* Hero Flash Sale Section */}
        {events && events.length > 0 && (
          <div className="mb-8 bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500 rounded-2xl p-6 text-white shadow-lg overflow-hidden relative">
            <div className="absolute -right-16 -top-16 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute -left-16 -bottom-16 w-64 h-64 bg-yellow-400 opacity-10 rounded-full blur-3xl animate-pulse" />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start mb-3">
                  <div className="p-2 bg-white bg-opacity-20 rounded-lg mr-3 backdrop-blur-sm">
                    <Zap className="w-8 h-8 text-yellow-300 animate-bounce" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-black uppercase tracking-tighter">Flash Sale</h2>
                    <p className="text-red-100 font-medium">{events[0].title}</p>
                  </div>
                </div>
                <p className="text-lg opacity-90 max-w-md line-clamp-2">
                  {events[0].description || "Don't miss out on our limited time offers! Grab your favorites before they're gone."}
                </p>
              </div>

              <div className="flex flex-col items-center bg-black bg-opacity-20 backdrop-blur-md rounded-2xl p-4 border border-white border-opacity-20 min-w-[200px]">
                <div className="text-sm font-bold uppercase tracking-widest text-yellow-300 mb-2">Ending In</div>
                <div className="text-4xl font-mono font-black tracking-tighter">{formatTime(flashSaleTime)}</div>
                <div className="w-full h-1 bg-white bg-opacity-20 rounded-full mt-3 overflow-hidden">
                  <motion.div
                    initial={{ width: "100%" }}
                    animate={{ width: "0%" }}
                    transition={{ duration: flashSaleTime, ease: "linear" }}
                    className="h-full bg-yellow-400"
                  />
                </div>
              </div>

              <div className="flex flex-col items-center">
                <div className="bg-white text-red-600 px-4 py-2 rounded-xl font-black text-2xl mb-3 shadow-xl transform -rotate-3">
                  UP TO {events[0].discount}% OFF
                </div>
                <button
                  onClick={() => navigate('/products')}
                  className="px-10 py-4 bg-gray-900 text-white font-black rounded-full hover:bg-black transition-all hover:scale-105 active:scale-95 shadow-2xl flex items-center group"
                >
                  SHOP NOW
                  <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        )}

        {!events || events.length === 0 && (
          <div className="mb-8 bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="mb-6 md:mb-0 md:mr-6">
                <div className="flex items-center mb-2">
                  <Zap className="w-6 h-6 mr-2" />
                  <h2 className="text-2xl font-bold">Flash Sale</h2>
                </div>
                <p className="text-red-100">Limited time offers ending soon!</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">{formatTime(flashSaleTime)}</div>
                <div className="text-sm opacity-90">Hours : Minutes : Seconds</div>
              </div>
              <button className="mt-6 md:mt-0 px-8 py-3 bg-white text-red-600 font-bold rounded-full hover:bg-gray-100 transition-colors shadow-lg">
                Shop Now
              </button>
            </div>
          </div>
        )}


        {/* Why Choose Us Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Why Choose Our Store</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className={`${benefit.bg} rounded-xl p-6 text-center`}
              >
                <benefit.icon className={`w-10 h-10 mx-auto mb-4 ${benefit.color}`} />
                <h3 className="font-bold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-sm text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>


      </div>
    </div>
  );
};

export default Home;