import { useState, useEffect, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Filter,
    X,
    Star,
    ShoppingCart,
    Tag,
    Clock,
    ChevronRight,
    Flame,
    Gift,
    Shield,
    Truck,
    Check,
    Sliders,
    Search,
    Grid,
    List,
    ChevronDown,
    Sparkles,
    MapPin,
    Phone,
    Mail,
    CheckCircle,
    Menu,
    Eye
} from 'lucide-react';
import { FaFire, FaBolt, FaCrown, FaRegHeart, FaHeart, FaFacebook, FaInstagram, FaTwitter, FaWhatsapp, FaStar } from 'react-icons/fa';
import CustomerChatWidget from '../../components/CustomerChatWidget/CustomerChatWidget';

const PublicStore = () => {
    const { storeId } = useParams();
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);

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
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
    const [viewMode, setViewMode] = useState('grid');
    const [filters, setFilters] = useState({
        priceRange: [0, 5000],
        selectedCategories: [],
        minRating: 0,
        inStock: true,
        sortBy: 'featured'
    });
    const [searchQuery, setSearchQuery] = useState('');

    const [customizedData, setCustomizedData] = useState(null);

    // Initial default values (will be overwritten by fetched data)
    const defaultHeaderData = {
        storeName: `Store ${storeId || ''}`,
        slogan: "Premium Electronics & Gadgets",
        logo: "https://picsum.photos/seed/logo/150/150",
        coverPhoto: "https://picsum.photos/seed/cover/1600/400",
        isVerified: true,
        rating: 4.8,
        location: "San Francisco, CA",
        contact: {
            phone: "+1 (555) 123-4567",
            email: "contact@techhaven.com"
        },
        socialMedia: {
            facebook: "https://facebook.com/techhaven",
            instagram: "https://instagram.com/techhaven",
            twitter: "https://twitter.com/techhaven"
        }
    };

    const [storeHeaderData, setStoreHeaderData] = useState(defaultHeaderData);
    const [events, setEvents] = useState([
        { id: 1, title: 'Flash Sale', icon: 'FaFire', color: 'from-orange-500 to-red-500', time: '02:45:33' },
        { id: 2, title: 'Mega Deals', icon: 'FaBolt', color: 'from-purple-500 to-pink-500', tag: 'Up to 70% OFF' },
        { id: 3, title: 'Premium Week', icon: 'FaCrown', color: 'from-amber-500 to-yellow-500', tag: 'Luxury Brands' }
    ]);
    const [offers, setOffers] = useState([
        { id: 1, title: '30% OFF', description: 'On Electronics', code: 'ELECTRO30', color: 'bg-blue-100 text-blue-700' },
        { id: 2, title: 'Free Shipping', description: 'Above $50', code: 'SHIPFREE', color: 'bg-emerald-100 text-emerald-700' },
        { id: 3, title: 'Buy 1 Get 1', description: 'On Fashion', code: 'BOGOFASH', color: 'bg-rose-100 text-rose-700' },
        { id: 4, title: 'Extra 15%', description: 'First Order', code: 'WELCOME15', color: 'bg-violet-100 text-violet-700' }
    ]);
    const [ads, setAds] = useState([]);

    const initialCategories = [
        { id: 'electronics', name: 'Electronics', icon: '⚡', count: 42, color: 'bg-blue-500' },
        { id: 'fashion', name: 'Fashion', icon: '👕', count: 86, color: 'bg-pink-500' },
        { id: 'home', name: 'Home & Living', icon: '🏠', count: 34, color: 'bg-emerald-500' },
        { id: 'sports', name: 'Sports', icon: '⚽', count: 28, color: 'bg-orange-500' },
        { id: 'books', name: 'Books', icon: '📚', count: 57, color: 'bg-purple-500' },
        { id: 'beauty', name: 'Beauty', icon: '💄', count: 39, color: 'bg-rose-500' },
        { id: 'toys', name: 'Toys', icon: '🧸', count: 23, color: 'bg-amber-500' },
        { id: 'grocery', name: 'Grocery', icon: '🛒', count: 64, color: 'bg-green-500' }
    ];

    useEffect(() => {
        const fetchStoreData = async () => {
            setLoading(true);
            try {
                // Fetch Products
                const productsResponse = await fetch(`/api/seller/products?storeId=${storeId}`);
                if (productsResponse.ok) {
                    const data = await productsResponse.json();
                    const mappedProducts = data.map(p => ({
                        id: p._id,
                        name: p.name,
                        price: p.discountPrice > 0 ? p.discountPrice : p.price,
                        originalPrice: p.discountPrice > 0 ? p.price : 0,
                        rating: 4.5,
                        reviewCount: 0,
                        category: p.category ? p.category.toLowerCase() : 'other',
                        image: p.thumbnail,
                        inStock: p.stock > 0,
                        isNew: p.isFeatured,
                        isFeatured: p.isFeatured,
                        discount: p.discountPrice > 0 ? Math.round(((p.price - p.discountPrice) / p.price) * 100) : 0
                    }));
                    setProducts(mappedProducts);
                    setFilteredProducts(mappedProducts);
                }

                // Fetch Customized Settings
                const customizedResponse = await fetch(`/api/seller/customized?storeId=${storeId}`);
                if (customizedResponse.ok) {
                    const customData = await customizedResponse.json();
                    if (customData && Object.keys(customData).length > 0) {
                        setCustomizedData(customData);

                        // Update Header Data
                        setStoreHeaderData({
                            storeName: customData.storeName || defaultHeaderData.storeName,
                            slogan: customData.tagline || defaultHeaderData.slogan,
                            logo: customData.logo || defaultHeaderData.logo,
                            coverPhoto: customData.banner || defaultHeaderData.coverPhoto,
                            isVerified: customData.isVerified || false,
                            rating: customData.rating || defaultHeaderData.rating,
                            location: customData.contact?.address || defaultHeaderData.location,
                            contact: {
                                phone: customData.contact?.phone || defaultHeaderData.contact.phone,
                                email: customData.contact?.email || defaultHeaderData.contact.email
                            },
                            socialMedia: {
                                facebook: customData.socialMedia?.facebook || defaultHeaderData.socialMedia.facebook,
                                instagram: customData.socialMedia?.instagram || defaultHeaderData.socialMedia.instagram,
                                twitter: customData.socialMedia?.twitter || defaultHeaderData.socialMedia.twitter
                            }
                        });

                        // Categories from customized data
                        if (customData.categories && customData.categories.length > 0) {
                            setCategories(customData.categories);
                        } else {
                            setCategories(initialCategories);
                        }
                    } else {
                        setCategories(initialCategories);
                    }
                } else {
                    setCategories(initialCategories);
                }

                // Fetch Events from Collection
                try {
                    const eventsRes = await fetch(`/api/seller/events?storeId=${storeId}`);
                    if (eventsRes.ok) {
                        const eventsData = await eventsRes.json();
                        const activeEvents = eventsData.filter(e => e.status === 'active' || e.status === 'upcoming');
                        if (activeEvents.length > 0) {
                            const mappedEvents = activeEvents.map((e, index) => ({
                                id: e._id,
                                title: e.title,
                                image: e.image,
                                icon: 'FaFire', // You could map e.type to icons if applicable
                                color: index % 2 === 0 ? 'from-orange-500 to-red-500' : 'from-purple-500 to-pink-500',
                                tag: e.type || (e.status === 'upcoming' ? 'Upcoming' : 'Live'),
                                time: e.endDate ? new Date(e.endDate).toLocaleDateString() : 'Soon'
                            }));
                            setEvents(mappedEvents);
                        }
                    }
                } catch (err) {
                    console.error("Error fetching events:", err);
                }

                // Fetch Offers from Collection
                try {
                    const offersRes = await fetch(`/api/seller/offers?storeId=${storeId}`);
                    if (offersRes.ok) {
                        const offersData = await offersRes.json();
                        const activeOffers = offersData.filter(o => o.status === 'active');
                        if (activeOffers.length > 0) {
                            const mappedOffers = activeOffers.map((o, index) => ({
                                id: o._id,
                                title: o.title,
                                description: o.description,
                                code: o.couponCode,
                                image: o.image,
                                color: index % 2 === 0 ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-700'
                            }));
                            setOffers(mappedOffers);
                        }
                    }
                } catch (err) {
                    console.error("Error fetching offers:", err);
                }

                // Fetch Ads from Collection
                try {
                    const adsRes = await fetch(`/api/seller/ads?storeId=${storeId}`);
                    if (adsRes.ok) {
                        const adsData = await adsRes.json();
                        const activeAds = adsData.filter(a => a.status === 'active');
                        if (activeAds.length > 0) {
                            const mappedAds = activeAds.map(a => ({
                                id: a._id,
                                title: a.title,
                                description: a.description,
                                bannerImage: a.bannerImage || a.image, // Fallback to image if bannerImage is empty
                                targetUrl: a.link
                            }));
                            setAds(mappedAds);
                        }
                    }
                } catch (err) {
                    console.error("Error fetching ads:", err);
                }
            } catch (error) {
                console.error('Error fetching store data:', error);
                setCategories(initialCategories);
            } finally {
                setLoading(false);
            }
        };

        if (storeId) {
            fetchStoreData();
        }
    }, [storeId]);

    useEffect(() => {
        let result = [...products];

        if (filters.selectedCategories.length > 0) {
            result = result.filter(p => filters.selectedCategories.includes(p.category));
        }

        if (filters.minRating > 0) {
            result = result.filter(p => parseFloat(p.rating) >= filters.minRating);
        }

        if (filters.inStock) {
            result = result.filter(p => p.inStock);
        }

        result = result.filter(p =>
            p.price >= filters.priceRange[0] &&
            p.price <= filters.priceRange[1]
        );

        if (searchQuery.trim()) {
            result = result.filter(p =>
                p.name.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        switch (filters.sortBy) {
            case 'price-low':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                result.sort((a, b) => b.rating - a.rating);
                break;
            case 'newest':
                result.sort((a, b) => (b.id > a.id ? 1 : -1)); // Assuming string ID comparison or similar
                break;
            default:
                result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
        }

        setFilteredProducts(result);
    }, [filters, products, searchQuery]);

    const handleFilterChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    const toggleCategory = (categoryId) => {
        setFilters(prev => ({
            ...prev,
            selectedCategories: prev.selectedCategories.includes(categoryId)
                ? prev.selectedCategories.filter(id => id !== categoryId)
                : [...prev.selectedCategories, categoryId]
        }));
    };

    const clearFilters = () => {
        setFilters({
            priceRange: [0, 5000],
            selectedCategories: [],
            minRating: 0,
            inStock: true,
            sortBy: 'featured'
        });
        setSearchQuery('');
    };

    const renderStars = (rating) => {
        return Array(5).fill(0).map((_, index) => (
            <FaStar
                key={index}
                className={`w-4 h-4 ${index < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}`}
            />
        ));
    };

    const FilterPanel = () => (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
        >
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                    <Sliders className="w-5 h-5 mr-2" />
                    Filters
                </h3>
                <button
                    onClick={clearFilters}
                    className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                >
                    Clear All
                </button>
            </div>

            <div className="space-y-6">
                <div>
                    <h4 className="font-medium text-gray-700 mb-3">Price Range</h4>
                    <div className="px-2">
                        <input
                            type="range"
                            min="0"
                            max="5000"
                            value={filters.priceRange[1]}
                            onChange={(e) => handleFilterChange('priceRange', [filters.priceRange[0], parseInt(e.target.value)])}
                            className="w-full h-2 bg-blue-100 rounded-lg appearance-none cursor-pointer"
                        />
                        <div className="flex justify-between mt-2 text-sm text-gray-600">
                            <span>$0</span>
                            <span className="font-semibold">Up to ${filters.priceRange[1]}</span>
                        </div>
                    </div>
                </div>

                <div>
                    <h4 className="font-medium text-gray-700 mb-3">Categories</h4>
                    <div className="space-y-2">
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => toggleCategory(category.id)}
                                className={`flex items-center justify-between w-full p-2 rounded-lg transition-colors ${filters.selectedCategories.includes(category.id)
                                    ? 'bg-blue-50 text-blue-700'
                                    : 'hover:bg-gray-50'
                                    }`}
                            >
                                <div className="flex items-center">
                                    <span className="text-lg mr-3">{category.icon}</span>
                                    <span>{category.name}</span>
                                </div>
                                <div className="flex items-center">
                                    <span className="text-sm text-gray-500 mr-2">{category.count}</span>
                                    {filters.selectedCategories.includes(category.id) && (
                                        <Check className="w-4 h-4 text-blue-600" />
                                    )}
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <h4 className="font-medium text-gray-700 mb-3">Rating</h4>
                    <div className="space-y-2">
                        {[4, 3, 2, 1].map((rating) => (
                            <button
                                key={rating}
                                onClick={() => handleFilterChange('minRating', rating)}
                                className={`flex items-center w-full p-2 rounded-lg transition-colors ${filters.minRating === rating
                                    ? 'bg-amber-50 text-amber-700'
                                    : 'hover:bg-gray-50'
                                    }`}
                            >
                                <div className="flex items-center">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`w-4 h-4 ${i < rating
                                                ? filters.minRating === rating
                                                    ? 'fill-amber-500 text-amber-500'
                                                    : 'fill-gray-300 text-gray-300'
                                                : 'text-gray-300'
                                                }`}
                                        />
                                    ))}
                                    <span className="ml-2">& above</span>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <div className="flex items-center justify-between">
                        <h4 className="font-medium text-gray-700">In Stock Only</h4>
                        <button
                            onClick={() => handleFilterChange('inStock', !filters.inStock)}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${filters.inStock ? 'bg-blue-600' : 'bg-gray-300'
                                }`}
                        >
                            <span
                                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${filters.inStock ? 'translate-x-6' : 'translate-x-1'
                                    }`}
                            />
                        </button>
                    </div>
                </div>
            </div>
        </motion.div>
    );

    const ProductCard = ({ product }) => (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full"
        >
            {/* Image Section */}
            <div className="relative aspect-square overflow-hidden bg-gray-50">
                <motion.div
                    className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundImage: `url(${product.image || "https://via.placeholder.com/400"})` }}
                />

                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Badge Container */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                    {product.discount > 0 && (
                        <span className="px-2.5 py-1 bg-rose-500 text-white text-[10px] font-bold uppercase tracking-wider rounded-full shadow-lg">
                            -{product.discount}% OFF
                        </span>
                    )}
                    {product.isNew && (
                        <span className="px-2.5 py-1 bg-emerald-500 text-white text-[10px] font-bold uppercase tracking-wider rounded-full shadow-lg">
                            New Arrival
                        </span>
                    )}
                </div>

                {/* Quick Actions */}
                <div className="absolute top-3 right-3 flex flex-col gap-2 translate-x-12 group-hover:translate-x-0 transition-transform duration-300">
                    <button className="p-2 bg-white/80 backdrop-blur-md text-gray-600 rounded-full shadow-md hover:bg-rose-500 hover:text-white transition-all">
                        <FaRegHeart className="w-4 h-4" />
                    </button>
                    <button
                        onClick={() => navigate(`/view-product/${product.id}`)}
                        className="p-2 bg-white/80 backdrop-blur-md text-gray-600 rounded-full shadow-md hover:bg-white transition-all"
                    >
                        <Eye className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Product Details */}
            <div className="p-5 flex-1 flex flex-col">
                <div className="mb-3">
                    <div className="flex justify-between items-center mb-1.5">
                        <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">
                            {categories.find(c => c.id === product.category)?.name}
                        </span>
                        <div className="flex items-center gap-1 bg-amber-50 px-1.5 py-0.5 rounded text-amber-600">
                            <Star className="w-3 h-3 fill-current" />
                            <span className="text-[10px] font-bold">{product.rating}</span>
                        </div>
                    </div>
                    <h3 className="font-bold text-gray-800 text-sm line-clamp-2 leading-snug group-hover:text-blue-600 transition-colors cursor-pointer" onClick={() => navigate(`/view-product/${product.id}`)}>
                        {product.name}
                    </h3>
                </div>

                <div className="mt-auto">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex flex-col">
                            <span className="text-xl font-extrabold text-gray-900 leading-none">
                                ${product.price.toFixed(2)}
                            </span>
                            {product.originalPrice > product.price && (
                                <span className="text-xs text-gray-400 line-through mt-1">
                                    ${product.originalPrice.toFixed(2)}
                                </span>
                            )}
                        </div>
                        {product.reviewCount > 0 && (
                            <span className="text-[10px] font-medium text-gray-400">
                                {product.reviewCount} reviews
                            </span>
                        )}
                    </div>

                    <div className="flex gap-2">
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => addToCart(product.id)}
                            disabled={!product.inStock}
                            className={`flex-1 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-sm ${product.inStock
                                ? 'bg-gray-900 text-white hover:bg-gray-800'
                                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                }`}
                        >
                            <ShoppingCart className="w-4 h-4" />
                            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                        </motion.button>
                    </div>
                </div>
            </div>
        </motion.div>
    );

    const SkeletonLoader = () => (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="aspect-square bg-gray-200 animate-pulse" />
                    <div className="p-4 space-y-3">
                        <div className="h-4 bg-gray-200 rounded animate-pulse" />
                        <div className="h-6 bg-gray-200 rounded animate-pulse" />
                        <div className="h-4 bg-gray-200 rounded animate-pulse w-2/3" />
                        <div className="flex justify-between">
                            <div className="h-6 bg-gray-200 rounded animate-pulse w-16" />
                            <div className="h-10 w-10 bg-gray-200 rounded-full animate-pulse" />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
            {/* Store Header */}
            <motion.header
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900"
            >
                {/* Cover Photo Container */}
                <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-transparent z-10" />
                    <img
                        src={storeHeaderData.coverPhoto}
                        alt={`${storeHeaderData.storeName} cover`}
                        className="w-full h-48 md:h-64 lg:h-80 object-cover opacity-40"
                        loading="lazy"
                    />
                </div>

                {/* Store Info Overlay */}
                <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-20 -mt-48 md:-mt-64 lg:-mt-80">
                    <div className="pt-32 md:pt-48 lg:pt-60 pb-8">
                        <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6">
                            {/* Logo */}
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: 'spring', stiffness: 200 }}
                                className="relative"
                            >
                                <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl border-4 border-white/20 bg-white/10 backdrop-blur-sm shadow-2xl flex items-center justify-center">
                                    <img
                                        src={storeHeaderData.logo}
                                        alt={`${storeHeaderData.storeName} logo`}
                                        className="w-full h-full object-cover rounded-2xl"
                                    />
                                </div>
                                {storeHeaderData.isVerified && (
                                    <div className="absolute -bottom-2 -right-2 bg-blue-500 text-white p-1.5 rounded-full border-2 border-white shadow-lg">
                                        <CheckCircle className="w-5 h-5" />
                                    </div>
                                )}
                            </motion.div>

                            {/* Store Details */}
                            <div className="flex-1 text-white">
                                <div className="flex items-center gap-2 flex-wrap">
                                    <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold">
                                        {storeHeaderData.storeName}
                                    </h1>
                                    <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                                        {renderStars(storeHeaderData.rating)}
                                        <span className="font-semibold ml-1">{storeHeaderData.rating}</span>
                                    </div>
                                </div>
                                <p className="text-lg md:text-xl text-white/90 mt-1">{storeHeaderData.slogan}</p>

                                <div className="flex flex-wrap items-center gap-4 mt-4">
                                    {storeHeaderData.location && (
                                        <div className="flex items-center gap-2 text-white/90 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                                            <MapPin className="w-4 h-4" />
                                            <span className="text-sm font-medium">{storeHeaderData.location}</span>
                                        </div>
                                    )}

                                    {/* Store ID Badge */}
                                    <div className="flex items-center gap-2 text-white/90 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                                        <Tag className="w-4 h-4" />
                                        <span className="text-sm font-medium">ID: {storeId}</span>
                                    </div>

                                    {storeHeaderData.contact.phone && (
                                        <a
                                            href={`tel:${storeHeaderData.contact.phone}`}
                                            className="flex items-center gap-2 text-white/90 hover:text-white bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-lg transition-colors"
                                        >
                                            <Phone className="w-4 h-4" />
                                            <span className="text-sm font-medium">{storeHeaderData.contact.phone}</span>
                                        </a>
                                    )}

                                    {storeHeaderData.contact.email && (
                                        <a
                                            href={`mailto:${storeHeaderData.contact.email}`}
                                            className="flex items-center gap-2 text-white/90 hover:text-white bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-lg transition-colors"
                                        >
                                            <Mail className="w-4 h-4" />
                                            <span className="text-sm font-medium">{storeHeaderData.contact.email}</span>
                                        </a>
                                    )}

                                    {/* Social Media */}
                                    <div className="flex items-center gap-2 ml-auto">
                                        {storeHeaderData.socialMedia.facebook && (
                                            <a
                                                href={storeHeaderData.socialMedia.facebook}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
                                            >
                                                <FaFacebook className="w-5 h-5" />
                                            </a>
                                        )}
                                        {storeHeaderData.socialMedia.instagram && (
                                            <a
                                                href={storeHeaderData.socialMedia.instagram}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
                                            >
                                                <FaInstagram className="w-5 h-5" />
                                            </a>
                                        )}
                                        {storeHeaderData.socialMedia.twitter && (
                                            <a
                                                href={storeHeaderData.socialMedia.twitter}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
                                            >
                                                <FaTwitter className="w-5 h-5" />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom gradient transition */}
                <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-gray-50 to-transparent" />
            </motion.header>

            <div className="container mx-auto px-4 py-8 -mt-4">
                {/* Event Cabinet */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                        <Flame className="w-6 h-6 mr-2 text-orange-500" />
                        Live Events
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {events.map((event) => {
                            const getIcon = (iconName) => {
                                // unexpected types handling
                                if (typeof iconName !== 'string') return <FaFire className="w-8 h-8" />;

                                switch (iconName) {
                                    case 'FaFire': return <FaFire className="w-8 h-8" />;
                                    case 'FaBolt': return <FaBolt className="w-8 h-8" />;
                                    case 'FaCrown': return <FaCrown className="w-8 h-8" />;
                                    default: return <FaFire className="w-8 h-8" />;
                                }
                            };

                            return (
                                <motion.div
                                    key={event.id}
                                    whileHover={{ scale: 1.02 }}
                                    className={`rounded-2xl p-6 text-white shadow-lg relative overflow-hidden cursor-pointer ${event.image ? 'bg-gray-900' : `bg-gradient-to-r ${event.color}`
                                        }`}
                                >
                                    {event.image ? (
                                        <>
                                            <div
                                                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 hover:scale-110"
                                                style={{ backgroundImage: `url(${event.image})` }}
                                            />
                                            <div className="absolute inset-0 bg-black/50" />
                                        </>
                                    ) : (
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16" />
                                    )}
                                    <div className="relative z-10">
                                        <div className="flex items-center justify-between">
                                            {getIcon(event.icon)}
                                            {event.tag && (
                                                <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-bold">
                                                    {event.tag}
                                                </span>
                                            )}
                                        </div>
                                        <h3 className="text-xl font-bold mt-4 mb-2">{event.title}</h3>
                                        {event.time && (
                                            <div className="flex items-center text-sm opacity-90">
                                                <Clock className="w-4 h-4 mr-2" />
                                                Ends in: <span className="font-mono font-bold ml-2">{event.time}</span>
                                            </div>
                                        )}
                                        <button className="mt-4 flex items-center text-sm font-medium hover:underline">
                                            Shop Now <ChevronRight className="w-4 h-4 ml-1" />
                                        </button>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>

                {/* Offer Cabinet */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="mb-8"
                >
                    <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                        <Gift className="w-6 h-6 mr-2 text-emerald-500" />
                        Special Offers
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
                        {offers.map((offer) => (
                            <motion.div
                                key={offer.id || offer._id}
                                whileHover={{ scale: 1.05 }}
                                className={`rounded-2xl p-5 shadow-sm border border-gray-200 relative overflow-hidden ${offer.image ? 'text-white' : offer.color || 'bg-blue-50'
                                    }`}
                            >
                                {offer.image && (
                                    <>
                                        <div
                                            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 hover:scale-110"
                                            style={{ backgroundImage: `url(${offer.image})` }}
                                        />
                                        <div className="absolute inset-0 bg-black/60" />
                                    </>
                                )}

                                <div className="relative z-10">
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <h3 className="text-2xl font-bold">{offer.title}</h3>
                                            <p className={`text-sm mt-1 ${offer.image ? 'text-gray-200' : 'opacity-90'}`}>{offer.description}</p>
                                        </div>
                                        <Tag className={`w-6 h-6 ${offer.image ? 'text-white/80' : 'opacity-50'}`} />
                                    </div>
                                    <div className="mt-4">
                                        <p className={`text-xs ${offer.image ? 'text-gray-300' : 'opacity-75'}`}>Use code:</p>
                                        <div className={`inline-block px-3 py-1 rounded-lg mt-1 font-mono font-bold text-lg ${offer.image ? 'bg-white/20 backdrop-blur-sm' : 'bg-black/5'
                                            }`}>
                                            {offer.code}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Ads Cabinet */}
                {ads.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 }}
                        className="mb-8"
                    >
                        <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                            <Sparkles className="w-6 h-6 mr-2 text-purple-500" />
                            Sponsored Ads
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {ads.map((ad) => (
                                <motion.div
                                    key={ad._id || ad.id}
                                    whileHover={{ y: -5 }}
                                    className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100"
                                >
                                    {ad.bannerImage && (
                                        <div className="h-40 bg-gray-100 overflow-hidden">
                                            <img
                                                src={ad.bannerImage}
                                                alt={ad.title}
                                                className="w-full h-full object-cover transition-transform hover:scale-105"
                                            />
                                        </div>
                                    )}
                                    <div className="p-5">
                                        <h3 className="text-lg font-bold text-gray-900 mb-2">{ad.title}</h3>
                                        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{ad.description}</p>
                                        {ad.targetUrl && (
                                            <a
                                                href={ad.targetUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-blue-600 font-medium text-sm hover:underline flex items-center"
                                            >
                                                Learn More <ChevronRight className="w-4 h-4 ml-1" />
                                            </a>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Main Content */}
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Filter Panel - Desktop */}
                    <div className="hidden lg:block lg:w-1/4">
                        <FilterPanel />

                        {/* Trust Badges */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="mt-6 bg-gradient-to-br from-gray-900 to-black rounded-2xl p-6 text-white"
                        >
                            <h4 className="font-semibold mb-4 flex items-center">
                                <Shield className="w-5 h-5 mr-2 text-blue-400" />
                                Shop With Confidence
                            </h4>
                            <div className="space-y-3">
                                <div className="flex items-center text-sm">
                                    <Check className="w-4 h-4 text-green-400 mr-3" />
                                    <span>Secure Payment</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <Truck className="w-4 h-4 text-blue-400 mr-3" />
                                    <span>Free Shipping Over $50</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <Sparkles className="w-4 h-4 text-amber-400 mr-3" />
                                    <span>30-Day Returns</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Products Section */}
                    <div className="lg:w-3/4">
                        {/* Category Cabinet */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="mb-8"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-2xl font-bold text-gray-900">Shop by Category</h2>
                                <button className="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center">
                                    View All <ChevronRight className="w-4 h-4 ml-1" />
                                </button>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4">
                                {categories.map((category) => (
                                    <motion.button
                                        key={category.id}
                                        whileHover={{ scale: 1.05 }}
                                        onClick={() => toggleCategory(category.id)}
                                        className={`p-4 rounded-xl border-2 transition-all ${filters.selectedCategories.includes(category.id)
                                            ? 'border-blue-500 bg-blue-50'
                                            : 'border-gray-200 hover:border-gray-300 bg-white'
                                            }`}
                                    >
                                        <div className="flex flex-col items-center">
                                            <div className={`w-12 h-12 ${category.color} rounded-full flex items-center justify-center text-white text-xl mb-3`}>
                                                {category.icon}
                                            </div>
                                            <span className="font-medium text-gray-900">{category.name}</span>
                                            <span className="text-sm text-gray-500 mt-1">{category.count} items</span>
                                        </div>
                                    </motion.button>
                                ))}
                            </div>
                        </motion.div>

                        {/* Filter Header */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                            <div className="flex items-center space-x-4 mb-4 sm:mb-0">
                                <button
                                    onClick={() => setMobileFilterOpen(true)}
                                    className="lg:hidden flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                                >
                                    <Filter className="w-4 h-4 mr-2" />
                                    Filters
                                </button>

                                <div className="relative flex-1 sm:max-w-xs">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Search products..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none"
                                    />
                                </div>
                            </div>

                            <div className="flex items-center space-x-4">
                                <div className="flex items-center bg-gray-100 rounded-lg p-1">
                                    <button
                                        onClick={() => setViewMode('grid')}
                                        className={`p-2 rounded ${viewMode === 'grid' ? 'bg-white shadow' : ''}`}
                                    >
                                        <Grid className="w-5 h-5" />
                                    </button>
                                    <button
                                        onClick={() => setViewMode('list')}
                                        className={`p-2 rounded ${viewMode === 'list' ? 'bg-white shadow' : ''}`}
                                    >
                                        <List className="w-5 h-5" />
                                    </button>
                                </div>

                                <select
                                    value={filters.sortBy}
                                    onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                                    className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none"
                                >
                                    <option value="featured">Featured</option>
                                    <option value="newest">Newest</option>
                                    <option value="price-low">Price: Low to High</option>
                                    <option value="price-high">Price: High to Low</option>
                                    <option value="rating">Top Rated</option>
                                </select>
                            </div>
                        </div>

                        {/* Results Info */}
                        <div className="mb-6">
                            <p className="text-gray-600">
                                Showing <span className="font-semibold text-gray-900">{filteredProducts.length}</span> products
                                {filters.selectedCategories.length > 0 && (
                                    <span> in {filters.selectedCategories.length} categories</span>
                                )}
                            </p>
                        </div>

                        {/* Products Grid */}
                        {loading ? (
                            <SkeletonLoader />
                        ) : filteredProducts.length === 0 ? (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-center py-16"
                            >
                                <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                                    <Search className="w-12 h-12 text-gray-400" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">No products found</h3>
                                <p className="text-gray-600 mb-6">Try adjusting your filters or search terms</p>
                                <button
                                    onClick={clearFilters}
                                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                                >
                                    Clear All Filters
                                </button>
                            </motion.div>
                        ) : (
                            <div className={`grid gap-6 ${viewMode === 'grid'
                                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                                : 'grid-cols-1'
                                }`}>
                                {filteredProducts.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Mobile Filter Drawer */}
            <AnimatePresence>
                {mobileFilterOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                            onClick={() => setMobileFilterOpen(false)}
                        />
                        <motion.div
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: "spring", damping: 25 }}
                            className="fixed inset-y-0 left-0 w-full max-w-sm bg-white z-50 overflow-y-auto lg:hidden"
                        >
                            <div className="p-6">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="text-xl font-bold text-gray-900">Filters</h3>
                                    <button
                                        onClick={() => setMobileFilterOpen(false)}
                                        className="p-2 hover:bg-gray-100 rounded-full"
                                    >
                                        <X className="w-6 h-6" />
                                    </button>
                                </div>
                                <FilterPanel />
                                <div className="mt-6 flex space-x-3">
                                    <button
                                        onClick={clearFilters}
                                        className="flex-1 py-3 border border-gray-300 rounded-lg font-medium"
                                    >
                                        Clear All
                                    </button>
                                    <button
                                        onClick={() => setMobileFilterOpen(false)}
                                        className="flex-1 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700"
                                    >
                                        Apply Filters
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
            {/* Chat Widget */}
            <CustomerChatWidget
                storeId={storeId}
                storeName={storeHeaderData?.storeName}
                storeLogo={storeHeaderData?.logo}
            />
        </div>
    );
};

export default PublicStore;
