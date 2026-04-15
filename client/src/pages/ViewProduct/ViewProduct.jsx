import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RefreshCw,
  Star,
  ShoppingCart,
  Heart,
  Eye,
  Truck,
  Shield,
  RotateCcw,
  Check,
  ChevronLeft,
  ChevronRight,
  X,
  Plus,
  Minus,
  Package,
  Calendar,
  MapPin,
  Scale,
  Ruler,
  Award,
  TrendingUp,
  Share2,
  ChevronDown,
  ChevronUp,
  Clock,
  Tag,
  Users,
  ThumbsUp,
  MessageSquare,
  Smile,
  ImageIcon,
  Send,
  Camera
} from 'lucide-react';
import {
  FiBox,
  FiShoppingBag,
  FiTruck,
  FiShield,
  FiStar,
  FiCheckCircle,
  FiPackage,
  FiGrid,
  FiUser
} from 'react-icons/fi';
import {
  FaTshirt,
  FaCar,
  FaRegStar,
  FaStarHalfAlt,
  FaCheck,
  FaShippingFast,
  FaExchangeAlt,
  FaLeaf,
  FaRecycle
} from 'react-icons/fa';

const ViewProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isComparing, setIsComparing] = useState(false);
  const [isImageZoomed, setIsImageZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const [selectedTab, setSelectedTab] = useState('description');
  const [reviews, setReviews] = useState([]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewForm, setReviewForm] = useState({
    rating: 5,
    comment: '',
    emoji: '',
    images: []
  });
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const currentUser = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`/api/seller/products/${id}`);
        const data = await response.json();

        // Handle both direct object (current backend) and {success: true, product} (typical pattern)
        const p = data.success ? data.product : data;

        if (p && p._id) {
          // Normalize the product data to match what the component expects
          const normalizedProduct = {
            id: p._id,
            storeId: p.storeId,
            name: p.name,
            brand: p.brand || 'Generic',
            category: p.category || 'General',
            subcategory: p.subcategory || 'General',
            sku: p.sku || 'N/A',
            status: (p.stock > 0 || p.status === 'active') ? 'in-stock' : 'out-of-stock',
            stock: p.stock || 0,
            price: p.price,
            discountPrice: p.discountPrice,
            discountPercentage: (p.price && p.discountPrice) ? Math.round(((p.price - p.discountPrice) / p.price) * 100) : 0,
            images: p.images && p.images.length > 0 ? p.images : [p.thumbnail || 'https://via.placeholder.com/600'],
            colors: p.colors ? p.colors.map(c => ({ id: c, name: c, value: c, stock: p.stock })) :
              p.color ? [{ id: p.color, name: p.color, value: p.color, stock: p.stock }] : [],
            sizes: p.sizes ? p.sizes.map(s => ({ id: s, name: s, stock: p.stock })) : [],
            description: p.description || '',
            specifications: p.specifications || {
              'General': [
                { key: 'Brand', value: p.brand || 'Generic' },
                { key: 'Category', value: p.category || 'General' },
                { key: 'SKU', value: p.sku || 'N/A' },
                { key: 'Weight', value: `${p.weight || 0} kg` }
              ]
            },
            attributes: p.attributes || {
              weight: `${p.weight || 0} kg`,
              dimensions: p.dimensions ? `${p.dimensions.length}x${p.dimensions.width}x${p.dimensions.height}` : 'N/A',
              warranty: '1 Year Manufacturer Warranty',
              material: 'Premium Quality',
              customAttributes: []
            },
            delivery: p.delivery || {
              estimatedDelivery: '3-5 Business Days',
              freeShippingThreshold: 50,
              returnPolicy: '30-Day Easy Returns',
              options: [
                { name: 'Standard Delivery', time: '3-5 Days', price: 0 },
                { name: 'Express Delivery', time: '1-2 Days', price: 15 }
              ]
            },
            seller: {
              name: p.sellerProfile?.storeName || p.sellerProfile?.fullName || 'Premium Seller',
              logo: p.sellerProfile?.storeLogo || p.sellerProfile?.profilePhoto,
              rating: p.sellerProfile?.storeRating || 4.8,
              totalSales: p.sellerProfile?.completedOrders || 0,
              joined: p.sellerProfile?.createdAt || '2023-01-01',
              responseRate: '98%',
              description: p.sellerProfile?.storeDescription || 'Professional seller with a high commitment to quality and customer satisfaction.',
              location: p.sellerProfile ? `${p.sellerProfile.city}, ${p.sellerProfile.country}` : 'Global'
            },
            relatedProducts: p.relatedProducts || [],
            tags: p.tags || p.seoKeywords || [],
            rating: p.rating || 4.5,
            totalReviews: p.reviews?.length || 0,
            reviews: p.reviews || []
          };
          setProduct(normalizedProduct);
          if (normalizedProduct.colors.length > 0) setSelectedColor(normalizedProduct.colors[0].id);
          if (normalizedProduct.sizes.length > 0) setSelectedSize(normalizedProduct.sizes[0].id);
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
    fetchReviews();
  }, [id]);

  const fetchReviews = async () => {
    try {
      const response = await fetch(`/api/reviews/product/${id}`);
      if (response.ok) {
        const data = await response.json();
        setReviews(data.data);
      }
    } catch (error) {
      console.error("Error fetching reviews:", error);
    }
  };

  const handleLikeReview = async (reviewId) => {
    if (!currentUser) {
      navigate('/login');
      return;
    }

    try {
      const response = await fetch(`/api/reviews/like/${reviewId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ customerId: currentUser._id })
      });
      if (response.ok) {
        fetchReviews();
      }
    } catch (error) {
      console.error("Error liking review:", error);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!currentUser) {
      navigate('/login');
      return;
    }

    try {
      setIsSubmittingReview(true);
      const formData = new FormData();
      formData.append('productId', id);
      formData.append('customerId', currentUser._id);
      formData.append('storeId', product.storeId);
      formData.append('rating', reviewForm.rating);
      formData.append('comment', reviewForm.comment);
      formData.append('emoji', reviewForm.emoji);

      reviewForm.images.forEach(img => {
        formData.append('images', img);
      });

      const response = await fetch('/api/reviews/submit', {
        method: 'POST',
        body: formData
      });

      if (response.ok) {
        setReviewForm({ rating: 5, comment: '', emoji: '', images: [] });
        setShowReviewForm(false);
        fetchReviews();
      }
    } catch (error) {
      console.error("Error submitting review:", error);
    } finally {
      setIsSubmittingReview(false);
    }
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setReviewForm(prev => ({ ...prev, images: [...prev.images, ...files] }));
  };

  const emojis = ['😊', '😍', '👍', '🔥', '✨', '💯', '❤️', '🙌'];

  const maxQuantity = useMemo(() => {
    if (!product) return 0;
    const colorStock = selectedColor
      ? product.colors.find(c => c.id === selectedColor)?.stock || 0
      : product.colors.length > 0 ? Math.max(...product.colors.map(c => c.stock)) : product.stock;

    const sizeStock = selectedSize
      ? product.sizes.find(s => s.id === selectedSize)?.stock || 0
      : product.sizes.length > 0 ? Math.max(...product.sizes.map(s => s.stock)) : product.stock;

    return Math.min(colorStock, sizeStock, product.stock);
  }, [selectedColor, selectedSize, product]);

  useEffect(() => {
    if (product) {
      if (product.colors.length > 0 && !selectedColor) {
        setSelectedColor(product.colors[0].id);
      }
      if (product.sizes.length > 0 && !selectedSize) {
        setSelectedSize(product.sizes[0].id);
      }
    }
  }, [product]);


  const handleQuantityChange = (action) => {
    if (action === 'increase' && quantity < maxQuantity) {
      setQuantity(prev => prev + 1);
    } else if (action === 'decrease' && quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <RefreshCw className="w-12 h-12 text-blue-600 animate-spin" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h2>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Go Back Home
        </button>
      </div>
    );
  }

  const productData = product;

  const handleAddToCart = async () => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      const response = await fetch('/api/cart/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerId: user._id,
          productId: productData.id,
          quantity: quantity
        }),
      });

      if (response.ok) {
        navigate('/cart');
      }
    } catch (error) {
      console.error("Error adding to cart:", error);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: productData.name,
        text: productData.description.substring(0, 100) + '...',
        url: window.location.href
      });
    }
  };

  const handleImageZoom = (e) => {
    if (!isImageZoomed) return;
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.pageX - left) / width) * 100;
    const y = ((e.pageY - top) / height) * 100;
    setZoomPosition({ x, y });
  };

  const handleBuyNow = () => {
    handleAddToCart();
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />);
      } else if (i === fullStars && hasHalfStar) {
        stars.push(<Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />);
      } else {
        stars.push(<Star key={i} size={16} className="text-gray-300" />);
      }
    }
    return stars;
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex flex-wrap items-center text-sm text-gray-600">
            <li className="hover:text-blue-600">
              <a href="/">Home</a>
            </li>
            <li className="mx-2">/</li>
            <li className="hover:text-blue-600">
              <a href={`/category/${productData.category.toLowerCase()}`}>{productData.category}</a>
            </li>
            <li className="mx-2">/</li>
            <li className="hover:text-blue-600">
              <a href={`/category/${productData.category.toLowerCase()}/${productData.subcategory.toLowerCase()}`}>
                {productData.subcategory}
              </a>
            </li>
            <li className="mx-2">/</li>
            <li className="text-gray-900 font-medium truncate">{productData.name}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Column - Product Media */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {/* Main Image */}
            <div className="relative bg-white rounded-2xl p-4 shadow-sm border border-gray-200 overflow-hidden">
              <motion.div
                className={`relative h-96 sm:h-[500px] rounded-xl overflow-hidden ${isImageZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
                onClick={() => setIsImageZoomed(!isImageZoomed)}
                onMouseMove={handleImageZoom}
                onMouseLeave={() => setIsImageZoomed(false)}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeImage}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    src={productData.images[activeImage]}
                    alt={productData.name}
                    className={`w-full h-full object-cover ${isImageZoomed ? 'scale-150' : 'scale-100'} transition-transform duration-300`}
                    style={
                      isImageZoomed
                        ? { transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%` }
                        : {}
                    }
                  />
                </AnimatePresence>

                {/* Zoom Indicator */}
                {isImageZoomed && (
                  <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                    Click to zoom out
                  </div>
                )}
              </motion.div>

              {/* Image Navigation */}
              <div className="absolute top-1/2 left-4 transform -translate-y-1/2">
                <button
                  onClick={() => setActiveImage(prev => (prev - 1 + productData.images.length) % productData.images.length)}
                  className="bg-white/80 hover:bg-white p-2 rounded-full shadow-lg"
                >
                  <ChevronLeft size={24} />
                </button>
              </div>
              <div className="absolute top-1/2 right-4 transform -translate-y-1/2">
                <button
                  onClick={() => setActiveImage(prev => (prev + 1) % productData.images.length)}
                  className="bg-white/80 hover:bg-white p-2 rounded-full shadow-lg"
                >
                  <ChevronRight size={24} />
                </button>
              </div>
            </div>

            {/* Thumbnail Gallery */}
            <div className="flex space-x-4 overflow-x-auto pb-2">
              {productData.images.map((img, index) => (
                <motion.button
                  key={index}
                  variants={cardVariants}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveImage(index)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 ${activeImage === index ? 'border-blue-500' : 'border-gray-200'} hover:border-blue-300 transition-colors`}
                >
                  <img
                    src={img}
                    alt={`Product view ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </motion.button>
              ))}
            </div>

            {/* Product Tags */}
            <div className="flex flex-wrap gap-2">
              {productData.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Product Info */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.1 }}
            className="space-y-8"
          >
            {/* Product Header */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
                  {productData.name}
                </h1>
                <button
                  onClick={handleShare}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <Share2 size={20} />
                </button>
              </div>

              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center">
                  <span className="text-gray-600 mr-2">Brand:</span>
                  <span className="font-medium text-gray-900">{productData.brand}</span>
                </div>
                <div className="w-px h-4 bg-gray-300" />
                <div className="flex items-center">
                  <span className="text-gray-600 mr-2">SKU:</span>
                  <span className="font-mono text-gray-900">{productData.sku}</span>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center">
                  {renderStars(productData.rating)}
                  <span className="ml-2 font-bold text-gray-900">{productData.rating}</span>
                </div>
                <span className="text-gray-500">({reviews.length} reviews)</span>
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${productData.status === 'in-stock' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {productData.status === 'in-stock' ? 'In Stock' : 'Out of Stock'}
                </div>
              </div>
            </div>

            {/* Pricing */}
            <div className="bg-gray-50 rounded-2xl p-6">
              <div className="flex items-center flex-wrap gap-4 mb-4">
                {productData.discountPrice ? (
                  <>
                    <span className="text-4xl font-bold text-gray-900">
                      ${productData.discountPrice.toFixed(2)}
                    </span>
                    <span className="text-2xl text-gray-500 line-through">
                      ${productData.price.toFixed(2)}
                    </span>
                    <span className="px-3 py-1 bg-red-500 text-white font-bold rounded-full">
                      Save {productData.discountPercentage}%
                    </span>
                  </>
                ) : (
                  <span className="text-4xl font-bold text-gray-900">
                    ${productData.price.toFixed(2)}
                  </span>
                )}
              </div>

              <div className="text-sm text-gray-600 space-y-1">
                <div className="flex items-center">
                  <Shield size={16} className="mr-2" />
                  {productData.taxIncluded ? 'Tax included' : `+ ${productData.taxRate}% VAT`}
                </div>
                {productData.offerValidUntil && (
                  <div className="flex items-center">
                    <Clock size={16} className="mr-2" />
                    Offer valid until {new Date(productData.offerValidUntil).toLocaleDateString()}
                  </div>
                )}
              </div>
            </div>

            {/* Color Variants */}
            {productData.colors.length > 0 && (
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Color:</h3>
                <div className="flex flex-wrap gap-3">
                  {productData.colors.map((color) => (
                    <motion.button
                      key={color.id}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedColor(color.id)}
                      disabled={color.stock === 0}
                      className={`relative p-1 rounded-full border-2 ${selectedColor === color.id ? 'border-blue-500' : 'border-gray-300'} ${color.stock === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:border-blue-300'}`}
                    >
                      <div
                        className="w-10 h-10 rounded-full"
                        style={{ backgroundColor: color.value }}
                      />
                      {selectedColor === color.id && (
                        <div className="absolute -top-1 -right-1 bg-blue-500 text-white w-5 h-5 rounded-full flex items-center justify-center">
                          <Check size={12} />
                        </div>
                      )}
                      {color.stock === 0 && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <X size={20} className="text-red-500" />
                        </div>
                      )}
                    </motion.button>
                  ))}
                </div>
                <div className="mt-2 text-sm text-gray-600">
                  Selected: {productData.colors.find(c => c.id === selectedColor)?.name}
                </div>
              </div>
            )}

            {/* Size Variants */}
            {productData.sizes.length > 0 && (
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Size:</h3>
                <div className="flex flex-wrap gap-3">
                  {productData.sizes.map((size) => (
                    <motion.button
                      key={size.id}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedSize(size.id)}
                      disabled={size.stock === 0}
                      className={`px-4 py-2 rounded-lg font-medium ${selectedSize === size.id ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-900 hover:bg-gray-200'} ${size.stock === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      {size.name}
                      {size.stock < 5 && size.stock > 0 && (
                        <span className="ml-2 text-xs">({size.stock} left)</span>
                      )}
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity & Actions */}
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Quantity:</h3>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={() => handleQuantityChange('decrease')}
                      disabled={quantity <= 1}
                      className="p-3 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Minus size={20} />
                    </button>
                    <span className="w-16 text-center font-bold text-lg">{quantity}</span>
                    <button
                      onClick={() => handleQuantityChange('increase')}
                      disabled={quantity >= maxQuantity}
                      className="p-3 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Plus size={20} />
                    </button>
                  </div>
                  <div className="text-sm text-gray-600">
                    {maxQuantity} items available
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAddToCart}
                  disabled={maxQuantity === 0}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center"
                >
                  <ShoppingCart size={20} className="mr-3" />
                  Add to Cart
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleBuyNow}
                  disabled={maxQuantity === 0}
                  className="flex-1 bg-gradient-to-r from-gray-900 to-gray-800 text-white py-4 rounded-xl font-bold text-lg hover:from-black hover:to-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center"
                >
                  <FiShoppingBag size={20} className="mr-3" />
                  Buy Now
                </motion.button>
              </div>

              <div className="flex flex-wrap gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className={`flex items-center px-4 py-3 rounded-lg ${isWishlisted ? 'bg-red-50 text-red-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                >
                  <Heart size={20} className={`mr-2 ${isWishlisted ? 'fill-current' : ''}`} />
                  {isWishlisted ? 'Wishlisted' : 'Wishlist'}
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsComparing(!isComparing)}
                  className={`flex items-center px-4 py-3 rounded-lg ${isComparing ? 'bg-blue-50 text-blue-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                >
                  <TrendingUp size={20} className="mr-2" />
                  {isComparing ? 'Comparing' : 'Compare'}
                </motion.button>
              </div>
            </div>

            {/* Delivery Information */}
            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                <Truck size={20} className="mr-2" />
                Delivery & Returns
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Estimated Delivery:</span>
                  <span className="font-medium">{productData.delivery.estimatedDelivery}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Free Shipping:</span>
                  <span className="font-medium">Orders over ${productData.delivery.freeShippingThreshold}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Return Policy:</span>
                  <span className="font-medium">{productData.delivery.returnPolicy}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Product Details Tabs */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
          className="mt-12 bg-white rounded-2xl shadow-sm border border-gray-200"
        >
          <div className="border-b border-gray-200">
            <nav className="flex overflow-x-auto">
              {['description', 'specifications', 'reviews', 'seller'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setSelectedTab(tab)}
                  className={`flex-1 min-w-0 px-6 py-4 font-medium text-center capitalize ${selectedTab === tab ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-gray-900'}`}
                >
                  {tab}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6 lg:p-8">
            <AnimatePresence mode="wait">
              {selectedTab === 'description' && (
                <motion.div
                  key="description"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div className={`${!isDescriptionExpanded ? 'max-h-96 overflow-hidden' : ''}`}>
                    <div className="prose max-w-none text-gray-700">
                      {productData.description.split('\n\n').map((paragraph, index) => (
                        <p key={index} className="mb-4">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                  <button
                    onClick={() => setIsDescriptionExpanded(!isDescriptionExpanded)}
                    className="text-blue-600 hover:text-blue-800 font-medium flex items-center"
                  >
                    {isDescriptionExpanded ? (
                      <>
                        Show Less <ChevronUp size={20} className="ml-2" />
                      </>
                    ) : (
                      <>
                        Read More <ChevronDown size={20} className="ml-2" />
                      </>
                    )}
                  </button>
                </motion.div>
              )}

              {selectedTab === 'specifications' && (
                <motion.div
                  key="specifications"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8"
                >
                  {Object.entries(productData.specifications).map(([category, items]) => (
                    <div key={category}>
                      <h4 className="text-lg font-semibold text-gray-900 mb-4">{category}</h4>
                      <div className="bg-gray-50 rounded-xl overflow-hidden">
                        <table className="w-full">
                          <tbody>
                            {items.map((item, index) => (
                              <tr key={index} className={`${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                                <td className="px-6 py-4 font-medium text-gray-700 border-b border-gray-200">
                                  {item.key}
                                </td>
                                <td className="px-6 py-4 text-gray-600 border-b border-gray-200">
                                  {item.value}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))}

                  {/* Attributes Section */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Additional Attributes</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="flex items-center mb-2">
                          <Scale size={20} className="text-gray-500 mr-2" />
                          <span className="font-medium">Weight</span>
                        </div>
                        <p className="text-gray-700">{productData.attributes.weight}</p>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="flex items-center mb-2">
                          <Ruler size={20} className="text-gray-500 mr-2" />
                          <span className="font-medium">Dimensions</span>
                        </div>
                        <p className="text-gray-700">{productData.attributes.dimensions}</p>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="flex items-center mb-2">
                          <Award size={20} className="text-gray-500 mr-2" />
                          <span className="font-medium">Warranty</span>
                        </div>
                        <p className="text-gray-700">{productData.attributes.warranty}</p>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="flex items-center mb-2">
                          <FaLeaf size={20} className="text-gray-500 mr-2" />
                          <span className="font-medium">Material</span>
                        </div>
                        <p className="text-gray-700">{productData.attributes.material}</p>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="flex items-center mb-2">
                          <MapPin size={20} className="text-gray-500 mr-2" />
                          <span className="font-medium">Country of Origin</span>
                        </div>
                        <p className="text-gray-700">{productData.specifications.General?.find(s => s.key === 'Country of Origin')?.value || 'N/A'}</p>
                      </div>
                    </div>

                    {/* Custom Attributes */}
                    <div className="mt-6">
                      <h5 className="font-medium text-gray-900 mb-3">Features</h5>
                      <div className="flex flex-wrap gap-3">
                        {productData.attributes.customAttributes.map((attr, index) => (
                          <div key={index} className="flex items-center bg-blue-50 text-blue-700 px-4 py-2 rounded-lg">
                            <FaCheck size={16} className="mr-2" />
                            <span className="font-medium">{attr.name}: {attr.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {selectedTab === 'reviews' && (
                <motion.div
                  key="reviews"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8"
                >
                  {/* Rating Summary */}
                  <div className="flex flex-col lg:flex-row items-center lg:items-start lg:space-x-12">
                    <div className="text-center lg:text-left mb-8 lg:mb-0">
                      <div className="text-5xl font-bold text-gray-900 mb-2">
                        {productData.rating}
                      </div>
                      <div className="flex items-center justify-center lg:justify-start mb-2">
                        {renderStars(productData.rating)}
                      </div>
                      <div className="text-gray-600">
                        {reviews.length} customer reviews
                      </div>
                    </div>

                    <div className="flex-1">
                      <button
                        onClick={() => setShowReviewForm(!showReviewForm)}
                        className="w-full lg:w-auto bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors"
                      >
                        {showReviewForm ? 'Cancel Review' : 'Write a Review'}
                      </button>
                    </div>
                  </div>

                  {/* Write Review Form */}
                  <AnimatePresence>
                    {showReviewForm && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-gray-50 rounded-2xl p-6 border border-gray-200 overflow-hidden"
                      >
                        <form onSubmit={handleReviewSubmit} className="space-y-4">
                          <div className="flex items-center gap-4">
                            <label className="font-bold text-gray-700">Rating:</label>
                            <div className="flex gap-1">
                              {[1, 2, 3, 4, 5].map(num => (
                                <button
                                  key={num}
                                  type="button"
                                  onClick={() => setReviewForm(prev => ({ ...prev, rating: num }))}
                                  className={`p-1 transition-colors ${reviewForm.rating >= num ? 'text-yellow-400' : 'text-gray-300'}`}
                                >
                                  <Star size={24} fill={reviewForm.rating >= num ? 'currentColor' : 'none'} />
                                </button>
                              ))}
                            </div>
                          </div>

                          <div>
                            <label className="font-bold text-gray-700 block mb-2">Message:</label>
                            <div className="relative">
                              <textarea
                                required
                                value={reviewForm.comment}
                                onChange={(e) => setReviewForm(prev => ({ ...prev, comment: e.target.value }))}
                                className="w-full p-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none min-h-[120px]"
                                placeholder="Share your experience..."
                              ></textarea>
                              <div className="absolute bottom-3 right-3 flex gap-2">
                                {emojis.map(e => (
                                  <button
                                    key={e}
                                    type="button"
                                    onClick={() => setReviewForm(prev => ({ ...prev, comment: prev.comment + e }))}
                                    className="hover:scale-125 transition-transform"
                                  >
                                    {e}
                                  </button>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-4">
                            <label className="w-full font-bold text-gray-700">Photos (Max 5):</label>
                            <div className="flex flex-wrap gap-3">
                              {reviewForm.images.map((img, i) => (
                                <div key={i} className="relative w-20 h-20 rounded-lg overflow-hidden border">
                                  <img src={URL.createObjectURL(img)} className="w-full h-full object-cover" alt="review" />
                                  <button
                                    type="button"
                                    onClick={() => setReviewForm(prev => ({ ...prev, images: prev.images.filter((_, idx) => idx !== i) }))}
                                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-0.5"
                                  >
                                    <X size={12} />
                                  </button>
                                </div>
                              ))}
                              {reviewForm.images.length < 5 && (
                                <label className="w-20 h-20 flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 transition-colors">
                                  <Camera size={24} className="text-gray-400" />
                                  <span className="text-[10px] text-gray-500 mt-1">Add Photo</span>
                                  <input type="file" multiple accept="image/*" onChange={handleImageChange} className="hidden" />
                                </label>
                              )}
                            </div>
                          </div>

                          <button
                            type="submit"
                            disabled={isSubmittingReview}
                            className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
                          >
                            {isSubmittingReview ? <RefreshCw className="animate-spin" /> : <Send size={18} />}
                            Submit Review
                          </button>
                        </form>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Reviews List */}
                  <div className="space-y-6">
                    {reviews.length === 0 ? (
                      <div className="text-center py-10 bg-gray-50 rounded-2xl border border-dashed border-gray-300">
                        <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <p className="text-gray-500 font-medium">No reviews yet. Be the first to share your thoughts!</p>
                      </div>
                    ) : (
                      reviews.map((review) => (
                        <div key={review._id} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center">
                              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold mr-4 shadow-sm">
                                {review.customerId?.profileImage ? (
                                  <img src={review.customerId.profileImage} className="w-full h-full object-cover rounded-full" alt="avatar" />
                                ) : (
                                  <span>{review.customerId?.name?.charAt(0) || 'U'}</span>
                                )}
                              </div>
                              <div>
                                <div className="font-bold text-gray-900">{review.customerId?.name || 'User'}</div>
                                <div className="text-xs text-gray-500">
                                  {new Date(review.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                                </div>
                              </div>
                            </div>
                            <div className="flex flex-col items-end">
                              <div className="flex mb-1">{renderStars(review.rating)}</div>
                              <span className="text-[10px] px-2 py-0.5 bg-green-100 text-green-700 rounded-full font-bold uppercase">Verified</span>
                            </div>
                          </div>

                          <p className="text-gray-700 leading-relaxed mb-4">{review.comment} {review.emoji}</p>

                          {review.images && review.images.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-4">
                              {review.images.map((img, i) => (
                                <div key={i} className="w-20 h-20 rounded-lg overflow-hidden border">
                                  <img src={img} className="w-full h-full object-cover" alt="review attachment" />
                                </div>
                              ))}
                            </div>
                          )}

                          <div className="flex items-center gap-4">
                            <button
                              onClick={() => handleLikeReview(review._id)}
                              className={`flex items-center gap-2 text-sm font-bold transition-all ${review.likes.includes(currentUser?._id) ? 'text-blue-600 scale-110' : 'text-gray-500 hover:text-blue-600'}`}
                            >
                              <ThumbsUp size={16} fill={review.likes.includes(currentUser?._id) ? 'currentColor' : 'none'} />
                              <span>{review.likes.length} Helpful</span>
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </motion.div>
              )}

              {selectedTab === 'seller' && (
                <motion.div
                  key="seller"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="flex items-center space-x-6">
                    <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold overflow-hidden border-2 border-white shadow-lg">
                      {productData.seller.logo ? (
                        <img src={productData.seller.logo} alt="Seller Logo" className="w-full h-full object-cover" />
                      ) : (
                        productData.seller.name.charAt(0)
                      )}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">{productData.seller.name}</h3>
                      <div className="flex items-center mt-2">
                        <div className="flex items-center">
                          {renderStars(productData.seller.rating)}
                          <span className="ml-2 font-bold">{productData.seller.rating}</span>
                        </div>
                        <span className="mx-4 text-gray-400">|</span>
                        <span className="text-gray-600">{productData.seller.totalSales.toLocaleString()} sales</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                      <div className="flex items-center mb-3">
                        <FiUser size={20} className="text-gray-500 mr-2" />
                        <span className="font-medium">Member Since</span>
                      </div>
                      <p className="text-gray-700 font-bold">{new Date(productData.seller.joined).getFullYear()}</p>
                    </div>
                    <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                      <div className="flex items-center mb-3">
                        <MapPin size={20} className="text-gray-500 mr-2" />
                        <span className="font-medium">Location</span>
                      </div>
                      <p className="text-gray-700 font-bold">{productData.seller.location}</p>
                    </div>
                    <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                      <div className="flex items-center mb-3">
                        <MessageSquare size={20} className="text-gray-500 mr-2" />
                        <span className="font-medium">Response Rate</span>
                      </div>
                      <p className="text-gray-700 font-bold">{productData.seller.responseRate}</p>
                    </div>
                    <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                      <div className="flex items-center mb-3">
                        <ThumbsUp size={20} className="text-gray-500 mr-2" />
                        <span className="font-medium">Seller Rating</span>
                      </div>
                      <p className="text-gray-700 font-bold">{productData.seller.rating}/5.0</p>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-6 rounded-xl">
                    <p className="text-gray-700">{productData.seller.description}</p>
                  </div>

                  {/* Delivery Options */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Delivery Options</h4>
                    <div className="space-y-4">
                      {productData.delivery.options.map((option, index) => (
                        <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                          <div>
                            <div className="font-medium text-gray-900">{option.name}</div>
                            <div className="text-sm text-gray-600">{option.time}</div>
                          </div>
                          <div className="font-bold text-gray-900">
                            ${option.price.toFixed(2)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Related Products */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.3 }}
          className="mt-12"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {productData.relatedProducts.map((product) => (
              <motion.div
                key={product.id}
                variants={cardVariants}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-200 hover:shadow-lg transition-shadow"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                    {product.name}
                  </h3>
                  <div className="text-xl font-bold text-gray-900">
                    ${product.price.toFixed(2)}
                  </div>
                  <button className="w-full mt-4 bg-gray-100 hover:bg-gray-200 text-gray-900 font-medium py-2 rounded-lg transition-colors">
                    View Details
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ViewProduct;