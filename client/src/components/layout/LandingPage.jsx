import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ShoppingBag,
    Star,
    Filter,
    X,
    Heart,
    Eye,
    ShoppingCart,
    Award,
    Truck,
    TrendingUp,
    Zap,
    Crown,
    ChevronDown,
    Grid,
    List,
    StarHalf,
    ShieldCheck,
    Headphones,
    Globe,
    RefreshCw,
    Store,
    Sparkles,
    ChevronLeft,
    ChevronRight,
    Play,
    Pause,
    PartyPopper
} from 'lucide-react';
import logo from '../../../public/logo.png';

const Home = () => {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [priceRange, setPriceRange] = useState([0, 10000]);
    const [minRating, setMinRating] = useState(0);
    const [inStock, setInStock] = useState(false);
    const [hasDiscount, setHasDiscount] = useState(false);
    const [showFilters, setShowFilters] = useState(false);
    const [viewMode, setViewMode] = useState('grid');
    const [wishlist, setWishlist] = useState([]);
    const [cartCount, setCartCount] = useState(0);
    const [activeTab, setActiveTab] = useState('featured');
    const [products, setProducts] = useState([]);
    const [isLoadingProducts, setIsLoadingProducts] = useState(true);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [autoPlay, setAutoPlay] = useState(true);
    const [carouselItems, setCarouselItems] = useState([]);
    const [events, setEvents] = useState([]);
    const [isLoadingLandingData, setIsLoadingLandingData] = useState(true);
    const [flashSaleTime, setFlashSaleTime] = useState(7200);
    const [columnsPerRow, setColumnsPerRow] = useState(8);
    const [showCelebration, setShowCelebration] = useState(false);
    const [confetti, setConfetti] = useState([]);
    const navigate = useNavigate();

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

    const getImageUrl = (path) => {
        if (!path) return "https://via.placeholder.com/800";
        if (path.startsWith('http')) return path;
        return `${window.location.origin.replace('5173', '5000')}${path.startsWith('/') ? '' : '/'}${path}`;
    };

    useEffect(() => {
        let interval;
        if (autoPlay && carouselItems.length > 0) {
            interval = setInterval(() => {
                setCurrentSlide((prev) => (prev + 1) % carouselItems.length);
            }, 5000);
        }
        return () => clearInterval(interval);
    }, [autoPlay, carouselItems.length]);

    // Celebration Effect on Login
    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('user'));
        const hasShownCelebration = sessionStorage.getItem('celebrationShown');

        if (user && user.role === 'customer' && !hasShownCelebration) {
            // Generate confetti particles
            const particles = Array.from({ length: 50 }, (_, i) => ({
                id: i,
                x: Math.random() * 100,
                y: -10,
                rotation: Math.random() * 360,
                color: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2'][Math.floor(Math.random() * 8)],
                size: Math.random() * 10 + 5,
                delay: Math.random() * 2
            }));

            setConfetti(particles);
            setShowCelebration(true);
            sessionStorage.setItem('celebrationShown', 'true');

            // Auto-hide after 4 seconds
            setTimeout(() => {
                setShowCelebration(false);
            }, 10000);
        }
    }, []);

    useEffect(() => {
        const fetchLandingData = async () => {
            try {
                setIsLoadingLandingData(true);
                const response = await fetch('/api/auth/landing-data');
                if (response.ok) {
                    const data = await response.json();

                    const normalizedCarousels = data.carousels.map(c => ({
                        id: c._id,
                        title: c.title,
                        subtitle: c.subtitle,
                        image: getImageUrl(c.image),
                        buttonText: c.ctaButtonText || "Shop Now",
                        color: c.backgroundColor || "from-blue-500 to-cyan-600",
                        badge: c.status === "active" ? "Active" : "Exclusive"
                    }));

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
                        reviews: Math.floor(Math.random() * 100),
                        inStock: p.stock > 0,
                        isFeatured: p.isFeatured,
                        isBestseller: p.price < 500,
                        isNew: true,
                        tags: p.isFeatured ? ["Featured"] : [],
                        image: getImageUrl(p.thumbnail || (p.images && p.images[0])),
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

        const timer = setInterval(() => {
            setFlashSaleTime(prev => prev > 0 ? prev - 1 : 0);
        }, 1000);

        fetchLandingData();
        fetchProducts();

        return () => clearInterval(timer);
    }, []);

    const formatTime = (seconds) => {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = seconds % 60;
        return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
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
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ customerId: user._id, productId: productId, quantity: 1 }),
            });
            if (response.ok) navigate('/cart');
        } catch (error) {
            console.error("Error adding to cart:", error);
        }
    };

    const toggleWishlist = (productId) => setWishlist(prev =>
        prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );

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

    const getGridColumns = () => {
        const colMap = {
            2: 'xl:grid-cols-2',
            4: 'xl:grid-cols-4',
            6: 'xl:grid-cols-6',
            8: 'xl:grid-cols-8',
            10: 'xl:grid-cols-10'
        };
        return `grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 ${colMap[columnsPerRow]} gap-3`;
    };


    const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % carouselItems.length);
    const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + carouselItems.length) % carouselItems.length);

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Celebration Animation */}
            <AnimatePresence>
                {showCelebration && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 pointer-events-none"
                    >
                        {/* Confetti Particles */}
                        {confetti.map((particle) => (
                            <motion.div
                                key={particle.id}
                                initial={{
                                    x: `${particle.x}vw`,
                                    y: '-10vh',
                                    rotate: particle.rotation,
                                    opacity: 1
                                }}
                                animate={{
                                    y: '110vh',
                                    rotate: particle.rotation + 720,
                                    opacity: [1, 1, 0]
                                }}
                                transition={{
                                    duration: 3 + Math.random() * 2,
                                    delay: particle.delay,
                                    ease: "easeIn"
                                }}
                                style={{
                                    position: 'absolute',
                                    width: `${particle.size}px`,
                                    height: `${particle.size}px`,
                                    backgroundColor: particle.color,
                                    borderRadius: Math.random() > 0.5 ? '50%' : '0%',
                                }}
                            />
                        ))}

                        {/* Welcome Message */}
                        <div className="fixed inset-0 flex items-center justify-center pointer-events-auto px-4">
                            <motion.div
                                initial={{ scale: 0, rotate: -180, opacity: 0 }}
                                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                                exit={{ scale: 0, rotate: 180, opacity: 0 }}
                                transition={{ type: "spring", duration: 0.8, bounce: 0.4 }}
                                className="relative max-w-lg w-full"
                            >
                                {/* Animated Background Glow */}
                                <motion.div
                                    animate={{
                                        scale: [1, 1.1, 1],
                                        opacity: [0.5, 0.8, 0.5]
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        ease: "easeInOut"
                                    }}
                                    className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl blur-2xl"
                                />

                                {/* Main Card */}
                                <div className="relative bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/20">
                                    {/* Animated Gradient Overlay */}
                                    <motion.div
                                        animate={{
                                            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
                                        }}
                                        transition={{
                                            duration: 5,
                                            repeat: Infinity,
                                            ease: "linear"
                                        }}
                                        className="absolute inset-0 opacity-10"
                                        style={{
                                            background: 'linear-gradient(45deg, #FF6B6B, #4ECDC4, #45B7D1, #FFA07A, #98D8C8)',
                                            backgroundSize: '200% 200%'
                                        }}
                                    />

                                    {/* Content */}
                                    <div className="relative p-8 md:p-12">
                                        {/* Floating Decorative Elements */}
                                        <motion.div
                                            animate={{
                                                y: [0, -15, 0],
                                                rotate: [0, 5, 0]
                                            }}
                                            transition={{
                                                duration: 3,
                                                repeat: Infinity,
                                                ease: "easeInOut"
                                            }}
                                            className="absolute top-4 right-4 w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-20 blur-xl"
                                        />
                                        <motion.div
                                            animate={{
                                                y: [0, 15, 0],
                                                rotate: [0, -5, 0]
                                            }}
                                            transition={{
                                                duration: 4,
                                                repeat: Infinity,
                                                ease: "easeInOut",
                                                delay: 0.5
                                            }}
                                            className="absolute bottom-4 left-4 w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full opacity-20 blur-xl"
                                        />



                                        {/* Website Logo */}
                                        <motion.div
                                            initial={{ scale: 0, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            transition={{ delay: 0.2, type: "spring", bounce: 0.5 }}
                                            className="mb-6 text-center"
                                        >
                                            <motion.div
                                                animate={{
                                                    y: [0, -8, 0]
                                                }}
                                                transition={{
                                                    duration: 2.5,
                                                    repeat: Infinity,
                                                    ease: "easeInOut"
                                                }}
                                                className="inline-block"
                                            >
                                                <div className="relative">
                                                    {/* Glow Effect */}
                                                    <motion.div
                                                        animate={{
                                                            scale: [1, 1.15, 1],
                                                            opacity: [0.3, 0.6, 0.3]
                                                        }}
                                                        transition={{
                                                            duration: 2,
                                                            repeat: Infinity,
                                                            ease: "easeInOut"
                                                        }}
                                                        className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur-xl"
                                                    />

                                                    {/* Logo */}
                                                    <img
                                                        src={logo}
                                                        alt="Website Logo"
                                                        className="relative w-20 h-20 md:w-24 md:h-24 object-contain rounded-2xl bg-white/50 p-2 shadow-lg border-2 border-white/30"
                                                    />
                                                </div>
                                            </motion.div>
                                        </motion.div>

                                        {/* Welcome Text */}
                                        <motion.div
                                            initial={{ y: 20, opacity: 0 }}
                                            animate={{ y: 0, opacity: 1 }}
                                            transition={{ delay: 0.3 }}
                                        >
                                            <h2 className="text-4xl md:text-6xl font-black mb-2">
                                                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                                                    WelcomeBack!
                                                </span>
                                            </h2>
                                            <motion.div
                                                animate={{
                                                    scaleX: [0, 1],
                                                }}
                                                transition={{
                                                    delay: 0.5,
                                                    duration: 0.8,
                                                    ease: "easeOut"
                                                }}
                                                className="h-1 w-32 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mx-auto mb-6"
                                            />
                                        </motion.div>

                                        {/* User Name with Badge */}
                                        <motion.div
                                            initial={{ y: 20, opacity: 0 }}
                                            animate={{ y: 0, opacity: 1 }}
                                            transition={{ delay: 0.5 }}
                                            className="mb-4 text-center"
                                        >
                                            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-50 to-purple-50 px-6 py-3 rounded-2xl border border-purple-100">
                                                <motion.div
                                                    animate={{
                                                        rotate: [0, 360]
                                                    }}
                                                    transition={{
                                                        duration: 3,
                                                        repeat: Infinity,
                                                        ease: "linear"
                                                    }}
                                                >
                                                    <Crown className="w-6 h-6 text-yellow-500" />
                                                </motion.div>
                                                <span className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                                                    {JSON.parse(localStorage.getItem('user'))?.name || 'Customer'}
                                                </span>
                                            </div>
                                        </motion.div>

                                        {/* Subtitle */}
                                        <motion.p
                                            initial={{ y: 20, opacity: 0 }}
                                            animate={{ y: 0, opacity: 1 }}
                                            transition={{ delay: 0.7 }}
                                            className="text-lg md:text-xl text-gray-600 mb-6 font-medium"
                                        >
                                            Ready for an amazing shopping experience?
                                        </motion.p>

                                        {/* Animated Sparkles */}
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ delay: 0.9, type: "spring" }}
                                            className="flex gap-3 justify-center items-center"
                                        >
                                            {[...Array(7)].map((_, i) => (
                                                <motion.div
                                                    key={i}
                                                    animate={{
                                                        y: [0, -12, 0],
                                                        rotate: [0, 180, 360],
                                                        scale: [1, 1.2, 1]
                                                    }}
                                                    transition={{
                                                        duration: 1.5,
                                                        repeat: Infinity,
                                                        delay: i * 0.15,
                                                        ease: "easeInOut"
                                                    }}
                                                    className="relative"
                                                >
                                                    <Sparkles
                                                        className="w-5 h-5 md:w-6 md:h-6"
                                                        style={{
                                                            color: ['#FFD700', '#FF6B6B', '#4ECDC4', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE'][i]
                                                        }}
                                                    />
                                                </motion.div>
                                            ))}
                                        </motion.div>

                                        {/* Bottom Decorative Line */}
                                        <motion.div
                                            initial={{ scaleX: 0 }}
                                            animate={{ scaleX: 1 }}
                                            transition={{ delay: 1.1, duration: 0.6 }}
                                            className="mt-8 h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent rounded-full"
                                        />
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
            <div className="mx-auto px-4 sm:px-6 lg:px-8 py-6">
                {/* Product & Filter Section */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden mb-8">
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

                                <div className="hidden lg:flex items-center space-x-2">
                                    {/* Columns Selector */}
                                    <div className="flex items-center mr-4">
                                        <label className="text-sm text-gray-600 mr-2">Columns:</label>
                                        <select
                                            value={columnsPerRow}
                                            onChange={(e) => setColumnsPerRow(Number(e.target.value))}
                                            className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        >
                                            <option value={2}>2 per row</option>
                                            <option value={4}>4 per row</option>
                                            <option value={6}>6 per row</option>
                                            <option value={8}>8 per row</option>
                                            <option value={10}>10 per row</option>
                                        </select>
                                    </div>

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
                                            <button onClick={() => setShowFilters(false)} className="lg:hidden p-2 hover:bg-gray-100 rounded">
                                                <X className="w-5 h-5" />
                                            </button>
                                        </div>
                                        <div className="space-y-6">
                                            <div>
                                                <h4 className="font-medium text-gray-700 mb-3">Price Range</h4>
                                                <div className="px-2">
                                                    <input
                                                        type="range" min="0" max="10000" step="50"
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
                                                <div className="flex items-center space-x-1">
                                                    {[1, 2, 3, 4, 5].map((star) => (
                                                        <button
                                                            key={star}
                                                            onClick={() => setMinRating(star)}
                                                            className={`p-1 rounded-md transition-colors ${minRating >= star ? 'text-yellow-500 bg-yellow-50' : 'text-gray-300 hover:bg-gray-50'}`}
                                                        >
                                                            <Star className="w-5 h-5 fill-current" />
                                                        </button>
                                                    ))}
                                                    {minRating > 0 && <button onClick={() => setMinRating(0)} className="text-xs text-gray-500 ml-2 hover:underline">Clear</button>}
                                                </div>
                                            </div>
                                            <div className="space-y-3">
                                                <label className="flex items-center cursor-pointer group">
                                                    <div className={`w-5 h-5 rounded border-2 mr-3 flex items-center justify-center transition-all ${inStock ? 'bg-blue-500 border-blue-500' : 'border-gray-300 group-hover:border-blue-400'}`}>
                                                        {inStock && <div className="w-2 h-2 bg-white rounded-full" />}
                                                    </div>
                                                    <input type="checkbox" className="hidden" checked={inStock} onChange={() => setInStock(!inStock)} />
                                                    <span className="text-sm text-gray-700">In Stock Only</span>
                                                </label>
                                                <label className="flex items-center cursor-pointer group">
                                                    <div className={`w-5 h-5 rounded border-2 mr-3 flex items-center justify-center transition-all ${hasDiscount ? 'bg-blue-500 border-blue-500' : 'border-gray-300 group-hover:border-blue-400'}`}>
                                                        {hasDiscount && <div className="w-2 h-2 bg-white rounded-full" />}
                                                    </div>
                                                    <input type="checkbox" className="hidden" checked={hasDiscount} onChange={() => setHasDiscount(!hasDiscount)} />
                                                    <span className="text-sm text-gray-700">On Sale</span>
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="flex-1 p-6">
                            <div className="mb-8 border-b border-gray-100 overflow-x-auto">
                                <div className="flex space-x-8 pb-4">
                                    {productTabs.map((tab) => (
                                        <button
                                            key={tab.id}
                                            onClick={() => setActiveTab(tab.id)}
                                            className={`flex items-center space-x-2 whitespace-nowrap pb-4 border-b-2 transition-all ${activeTab === tab.id ? 'border-blue-500 text-blue-600 translate-y-[2px]' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                                        >
                                            <tab.icon className="w-4 h-4" />
                                            <span className="font-bold">{tab.label}</span>
                                            <span className="text-xs px-2 py-0.5 bg-gray-100 rounded-full">{tab.count}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {isLoadingProducts ? (
                                <div className={getGridColumns()}>
                                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                                        <div key={n} className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm animate-pulse">
                                            <div className="h-40 bg-gray-50" />
                                            <div className="p-3 space-y-2">
                                                <div className="h-2 bg-gray-50 rounded w-1/2" />
                                                <div className="h-2 bg-gray-50 rounded w-full" />
                                                <div className="h-6 bg-gray-50 rounded-lg mt-2" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className={viewMode === 'grid' ? getGridColumns() : "space-y-6"}>
                                    {getTabProducts().map((product) => (
                                        <motion.div key={product.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-300 group shadow-sm ${viewMode === 'list' ? 'flex' : ''}`}>
                                            <div className={`relative overflow-hidden ${viewMode === 'list' ? 'w-48 h-32' : 'h-40 w-full'}`}>
                                                <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                                                <div className="absolute top-2 left-2 flex flex-col gap-1">
                                                    {product.discount > 0 && <span className="bg-red-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded shadow-sm">-{product.discount}%</span>}
                                                </div>
                                                <div className="absolute bottom-2 right-2 flex flex-col gap-1 transform translate-x-10 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                                                    <button onClick={() => toggleWishlist(product.id)} className={`p-1.5 rounded-full shadow-md ${wishlist.includes(product.id) ? 'bg-red-500 text-white' : 'bg-white/90 text-gray-700 hover:bg-white'}`}><Heart size={14} className={wishlist.includes(product.id) ? 'fill-current' : ''} /></button>
                                                    <button onClick={() => navigate(`/view-product/${product.id}`)} className="p-1.5 rounded-full shadow-md bg-white/90 text-gray-700 hover:bg-white"><Eye size={14} /></button>
                                                </div>
                                            </div>
                                            <div className={`p-3 flex-1 flex flex-col justify-between ${viewMode === 'list' ? 'pl-4' : ''}`}>
                                                <div>
                                                    <div className="flex items-center justify-between mb-1">
                                                        <span className="text-[9px] font-bold text-blue-600 uppercase tracking-tight truncate max-w-[60%]">{product.category}</span>
                                                        <div className="flex items-center gap-0.5">
                                                            <Star size={8} className="fill-yellow-500 text-yellow-500" />
                                                            <span className="text-[8px] font-bold text-gray-600">{product.rating}</span>
                                                        </div>
                                                    </div>
                                                    <h3 className="text-xs font-bold text-gray-800 mb-1 truncate leading-tight group-hover:text-blue-600 transition-colors">{product.name}</h3>
                                                </div>
                                                <div className="mt-2">
                                                    <div className="flex items-center justify-between mb-2">
                                                        <div className="flex flex-col">
                                                            <span className="text-sm font-black text-gray-900">${product.price}</span>
                                                            {product.discount > 0 && <span className="text-[10px] text-gray-400 line-through leading-none">${(product.price * (1 + product.discount / 100)).toFixed(0)}</span>}
                                                        </div>
                                                    </div>
                                                    <div className="flex gap-1">
                                                        <button onClick={() => addToCart(product.id)} disabled={!product.inStock} className={`flex-1 py-1.5 rounded-lg font-bold text-[10px] transition-all flex items-center justify-center gap-1.5 ${product.inStock ? 'bg-gray-900 text-white hover:bg-gray-800' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}><ShoppingCart size={12} />{product.inStock ? 'Add' : 'Out'}</button>
                                                        {product.storeId && (
                                                            <button
                                                                onClick={() => navigate(`/store/${product.storeId}`)}
                                                                className="p-1.5 border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-600 transition-colors"
                                                                title="Visit Store"
                                                            >
                                                                <Store size={12} />
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            {/* Hero Carousel Section */}
            {carouselItems.length > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="relative h-64 sm:h-80 md:h-96 lg:h-[500px] rounded-2xl overflow-hidden mb-8 shadow-xl mx-4 sm:mx-6 lg:mx-8"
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
                <div className="mx-4 sm:mx-6 lg:mx-8 mb-8">
                    <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-6 text-white shadow-2xl overflow-hidden relative border border-white/10">
                        {/* Animated background elements */}
                        <motion.div
                            animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
                            transition={{ duration: 20, repeat: Infinity }}
                            className="absolute -right-20 -top-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"
                        />
                        <motion.div
                            animate={{ scale: [1, 1.3, 1], rotate: [0, -90, 0] }}
                            transition={{ duration: 15, repeat: Infinity }}
                            className="absolute -left-20 -bottom-20 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl"
                        />

                        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                            <div className="flex-1 text-center md:text-left">
                                <motion.div
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    className="flex items-center justify-center md:justify-start mb-4"
                                >
                                    <div className="p-3 bg-white/20 rounded-2xl mr-4 backdrop-blur-xl border border-white/30 shadow-inner">
                                        <Zap className="w-8 h-8 text-yellow-300 animate-pulse fill-yellow-300/20" />
                                    </div>
                                    <div>
                                        <h2 className="text-4xl font-black uppercase tracking-tighter leading-none mb-1">Flash Sale</h2>
                                        <div className="h-1 w-20 bg-yellow-300 rounded-full" />
                                    </div>
                                </motion.div>

                                <motion.h3
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.1 }}
                                    className="text-2xl font-bold text-white mb-2"
                                >
                                    {events[0].title}
                                </motion.h3>

                                <motion.p
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.2 }}
                                    className="text-lg text-white/80 max-w-xl line-clamp-2 font-medium"
                                >
                                    {events[0].description || "Extreme discounts on your favorite items. Limited time only!"}
                                </motion.p>
                            </div>

                            <div className="flex flex-col items-center">
                                <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-2xl min-w-[240px] text-center mb-6">
                                    <div className="text-xs font-black uppercase tracking-[0.2em] text-yellow-300 mb-3 drop-shadow-sm">Offer Ends In</div>
                                    <div className="flex justify-center gap-3">
                                        {formatTime(flashSaleTime).split(':').map((unit, i) => (
                                            <div key={i} className="flex flex-col items-center">
                                                <div className="text-4xl font-black bg-white text-indigo-600 w-14 h-14 flex items-center justify-center rounded-xl shadow-lg leading-none">
                                                    {unit}
                                                </div>
                                                <div className="text-[10px] font-bold mt-1 uppercase opacity-60">
                                                    {['hrs', 'min', 'sec'][i]}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="flex flex-col items-center">
                                        <div className="bg-yellow-400 text-indigo-900 px-4 py-1 rounded-full font-black text-sm mb-2 shadow-lg transform -rotate-2">
                                            SAVE UP TO {events[0].discount}%
                                        </div>
                                        <button
                                            onClick={() => navigate('/products')}
                                            className="px-12 py-4 bg-white text-indigo-600 font-black rounded-full hover:bg-indigo-50 transition-all hover:scale-105 active:scale-95 shadow-[0_20px_50px_rgba(0,0,0,0.2)] flex items-center group relative overflow-hidden"
                                        >
                                            <span className="relative z-10">EXPLORE DEALS</span>
                                            <ChevronRight className="w-5 h-5 ml-2 relative z-10 group-hover:translate-x-1 transition-transform" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Benefits Section */}
            <div className="grid grid-cols-1 px-10 py-10 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
                {benefits.map((benefit) => (
                    <div key={benefit.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow text-center">
                        <div className={`w-12 h-12 ${benefit.bg} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                            <benefit.icon className={`w-6 h-6 ${benefit.color}`} />
                        </div>
                        <h4 className="font-bold text-gray-900 text-sm mb-1">{benefit.title}</h4>
                        <p className="text-xs text-gray-500">{benefit.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Home;
