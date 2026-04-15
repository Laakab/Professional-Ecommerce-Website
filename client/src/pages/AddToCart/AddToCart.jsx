import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingCart,
  Trash2,
  Heart,
  X,
  Plus,
  Minus,
  ArrowLeft,
  Shield,
  Truck,
  Check,
  AlertCircle,
  Package,
  CreditCard,
  Lock,
  Tag,
  Percent,
  ChevronRight,
  ShoppingBag,
  RefreshCw,
  Star,
  Globe,
  Clock,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  Trash
} from 'lucide-react';

const AddToCart = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    const fetchCartItems = async () => {
      if (!user) {
        setIsLoading(false);
        return;
      }
      try {
        const response = await fetch(`/api/cart/${user._id}`);
        const data = await response.json();
        if (data.success) {
          const mappedItems = data.cartItems
            .filter(item => item.productId) // Ensure product still exists
            .map(item => ({
              dbId: item._id,
              id: item.productId._id,
              name: item.productId.name,
              brand: item.productId.brand || 'Generic',
              image: item.productId.thumbnail || (item.productId.images && item.productId.images[0]) || 'https://via.placeholder.com/400',
              color: item.productId.color || 'Default',
              size: (item.productId.sizes && item.productId.sizes[0]) || 'Standard',
              price: item.productId.price,
              discount: item.productId.discountPrice ? Math.round(((item.productId.price - item.productId.discountPrice) / item.productId.price) * 100) : 0,
              quantity: item.quantity,
              maxQuantity: item.productId.stock || 10,
              inStock: item.productId.stock > 0,
              deliveryEstimate: '2-5 days',
              savedForLater: false
            }));
          setCartItems(mappedItems);
        } else {
          console.warn("API returned success:false", data);
        }
      } catch (error) {
        console.error("Error fetching cart items:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCartItems();
  }, []);

  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [showPromoInput, setShowPromoInput] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: '' });

  const showToast = (message, type) => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: '' }), 3000);
  };

  const updateQuantity = async (id, change) => {
    const item = cartItems.find(i => i.id === id);
    if (!item) return;

    const newQuantity = item.quantity + change;
    if (newQuantity < 1 || newQuantity > item.maxQuantity) return;

    try {
      const response = await fetch(`/api/cart/${item.dbId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity: newQuantity })
      });

      if (response.ok) {
        setCartItems(items =>
          items.map(i => i.id === id ? { ...i, quantity: newQuantity } : i)
        );
        showToast(`Quantity updated to ${newQuantity}`, 'success');
      }
    } catch (error) {
      console.error("Error updating quantity:", error);
    }
  };

  const removeItem = async (id) => {
    const item = cartItems.find(i => i.id === id);
    if (!item) return;

    try {
      const response = await fetch(`/api/cart/${item.dbId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        showToast(`${item.name} removed from cart`, 'info');
        setCartItems(items => items.filter(i => i.id !== id));
      }
    } catch (error) {
      console.error("Error removing item:", error);
    }
  };

  const toggleSaveForLater = (id) => {
    setCartItems(items =>
      items.map(item => {
        if (item.id === id) {
          const action = item.savedForLater ? 'moved back to cart' : 'saved for later';
          showToast(`${item.name} ${action}`, 'success');
          return { ...item, savedForLater: !item.savedForLater };
        }
        return item;
      })
    );
  };

  const clearCart = async () => {
    if (cartItems.length > 0 && user) {
      try {
        const response = await fetch(`/api/cart/clear/${user._id}`, {
          method: 'DELETE'
        });

        if (response.ok) {
          showToast('All items removed from cart', 'info');
          setCartItems([]);
        }
      } catch (error) {
        console.error("Error clearing cart:", error);
      }
    }
  };

  const applyPromoCode = () => {
    const validCodes = {
      'SAVE10': 10,
      'WELCOME15': 15,
      'FLASH20': 20
    };

    if (promoCode.toUpperCase() in validCodes) {
      const discount = validCodes[promoCode.toUpperCase()];
      setAppliedPromo({ code: promoCode.toUpperCase(), discount });
      showToast(`Promo code applied! ${discount}% discount`, 'success');
      setPromoCode('');
      setShowPromoInput(false);
    } else {
      showToast('Invalid promo code', 'error');
    }
  };

  const calculateSubtotal = useMemo(() => {
    return cartItems
      .filter(item => !item.savedForLater)
      .reduce((total, item) => {
        const discountedPrice = item.price * (1 - item.discount / 100);
        return total + (discountedPrice * item.quantity);
      }, 0);
  }, [cartItems]);

  const calculateDiscount = useMemo(() => {
    const itemDiscounts = cartItems
      .filter(item => !item.savedForLater)
      .reduce((total, item) => {
        return total + (item.price * (item.discount / 100) * item.quantity);
      }, 0);

    const promoDiscount = appliedPromo
      ? calculateSubtotal * (appliedPromo.discount / 100)
      : 0;

    return itemDiscounts + promoDiscount;
  }, [cartItems, appliedPromo, calculateSubtotal]);

  const calculateTax = useMemo(() => {
    const taxableAmount = calculateSubtotal - calculateDiscount;
    return taxableAmount * 0.085; // 8.5% tax
  }, [calculateSubtotal, calculateDiscount]);

  const deliveryCharge = useMemo(() => {
    return calculateSubtotal >= 50 ? 0 : 9.99;
  }, [calculateSubtotal]);

  const grandTotal = useMemo(() => {
    return calculateSubtotal - calculateDiscount + calculateTax + deliveryCharge;
  }, [calculateSubtotal, calculateDiscount, calculateTax, deliveryCharge]);

  const activeCartItems = useMemo(() =>
    cartItems.filter(item => !item.savedForLater),
    [cartItems]
  );

  const savedItems = useMemo(() =>
    cartItems.filter(item => item.savedForLater),
    [cartItems]
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {isLoading ? (
        <div className="flex items-center justify-center min-h-screen">
          <RefreshCw className="w-8 h-8 text-blue-600 animate-spin" />
        </div>
      ) : (
        <>
          <AnimatePresence>
            {toast.show && (
              <motion.div
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg ${toast.type === 'success' ? 'bg-green-500' :
                  toast.type === 'error' ? 'bg-red-500' :
                    'bg-blue-500'
                  } text-white`}
              >
                <div className="flex items-center">
                  {toast.type === 'success' && <Check className="w-5 h-5 mr-2" />}
                  {toast.type === 'error' && <AlertCircle className="w-5 h-5 mr-2" />}
                  <span>{toast.message}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center">
                  <ShoppingCart className="w-8 h-8 text-blue-600 mr-3" />
                  <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                      Shopping Cart
                    </h1>
                    <p className="text-gray-600">
                      {activeCartItems.length} item{activeCartItems.length !== 1 ? 's' : ''} in your cart
                    </p>
                  </div>
                </div>

                {activeCartItems.length > 0 && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={clearCart}
                    className="px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors flex items-center"
                  >
                    <Trash className="w-4 h-4 mr-2" />
                    Clear Cart
                  </motion.button>
                )}
              </div>
            </motion.div>

            {activeCartItems.length === 0 ? (
              // Empty Cart State
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 sm:p-12 text-center"
              >
                <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Your cart is empty
                </h2>
                <p className="text-gray-600 mb-6 max-w-md mx-auto">
                  Looks like you haven't added any items to your cart yet. Start shopping to discover amazing products!
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => navigate('/')}
                    className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <ShoppingBag className="inline w-5 h-5 mr-2" />
                    Start Shopping
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => navigate('/')}
                    className="px-8 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <ArrowLeft className="inline w-5 h-5 mr-2" />
                    Continue Shopping
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Cart Items List */}
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="lg:col-span-2 space-y-4"
                >
                  {activeCartItems.map((item) => (
                    <motion.div
                      key={item.id}
                      variants={itemVariants}
                      layout
                      className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-sm transition-shadow"
                    >
                      <div className="p-4 sm:p-6">
                        <div className="flex flex-col sm:flex-row gap-4">
                          {/* Product Image */}
                          <div className="flex-shrink-0">
                            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-lg overflow-hidden bg-gray-100">
                              <img
                                src={item.image}
                                alt={item.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          </div>

                          {/* Product Details */}
                          <div className="flex-1">
                            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                              <div className="flex-1">
                                <h3 className="font-bold text-gray-900 text-lg mb-1">
                                  {item.name}
                                </h3>
                                <p className="text-gray-600 text-sm mb-2">
                                  Brand: <span className="font-medium">{item.brand}</span>
                                </p>

                                <div className="flex flex-wrap gap-2 mb-3">
                                  {item.color && (
                                    <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                                      Color: {item.color}
                                    </span>
                                  )}
                                  {item.size && (
                                    <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                                      Size: {item.size}
                                    </span>
                                  )}
                                </div>

                                <div className="flex items-center text-sm text-gray-600 mb-3">
                                  <Truck className="w-4 h-4 mr-2" />
                                  <span>Delivery: {item.deliveryEstimate}</span>
                                </div>

                                <div className="flex items-center">
                                  {item.inStock ? (
                                    <div className="flex items-center text-green-600">
                                      <CheckCircle className="w-4 h-4 mr-1" />
                                      <span className="text-sm">In Stock</span>
                                    </div>
                                  ) : (
                                    <div className="flex items-center text-red-600">
                                      <AlertCircle className="w-4 h-4 mr-1" />
                                      <span className="text-sm">Out of Stock</span>
                                    </div>
                                  )}
                                </div>
                              </div>

                              {/* Price & Quantity */}
                              <div className="flex flex-col items-end">
                                <div className="mb-3 text-right">
                                  {item.discount > 0 ? (
                                    <>
                                      <span className="text-xl font-bold text-gray-900">
                                        ${(item.price * (1 - item.discount / 100)).toFixed(2)}
                                      </span>
                                      <span className="ml-2 text-sm text-gray-500 line-through">
                                        ${item.price.toFixed(2)}
                                      </span>
                                      <span className="ml-2 px-2 py-1 bg-red-100 text-red-600 text-xs font-bold rounded">
                                        -{item.discount}%
                                      </span>
                                    </>
                                  ) : (
                                    <span className="text-xl font-bold text-gray-900">
                                      ${item.price.toFixed(2)}
                                    </span>
                                  )}
                                  <div className="text-sm text-gray-500">
                                    per unit
                                  </div>
                                </div>

                                {/* Quantity Selector */}
                                <div className="flex items-center mb-4">
                                  <motion.button
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => updateQuantity(item.id, -1)}
                                    disabled={item.quantity <= 1}
                                    className={`p-2 border border-gray-300 rounded-l-lg ${item.quantity <= 1
                                      ? 'text-gray-300 cursor-not-allowed'
                                      : 'hover:bg-gray-50'
                                      }`}
                                  >
                                    <Minus className="w-4 h-4" />
                                  </motion.button>
                                  <div className="w-12 py-2 border-y border-gray-300 text-center font-semibold">
                                    {item.quantity}
                                  </div>
                                  <motion.button
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => updateQuantity(item.id, 1)}
                                    disabled={item.quantity >= item.maxQuantity}
                                    className={`p-2 border border-gray-300 rounded-r-lg ${item.quantity >= item.maxQuantity
                                      ? 'text-gray-300 cursor-not-allowed'
                                      : 'hover:bg-gray-50'
                                      }`}
                                  >
                                    <Plus className="w-4 h-4" />
                                  </motion.button>
                                </div>

                                <div className="text-lg font-bold text-gray-900">
                                  ${((item.price * (1 - item.discount / 100)) * item.quantity).toFixed(2)}
                                </div>
                              </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-100 mt-4">
                              <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => toggleSaveForLater(item.id)}
                                className="px-3 py-1.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm flex items-center"
                              >
                                <Heart className="w-4 h-4 mr-2" />
                                Save for Later
                              </motion.button>
                              <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => removeItem(item.id)}
                                className="px-3 py-1.5 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors text-sm flex items-center"
                              >
                                <Trash2 className="w-4 h-4 mr-2" />
                                Remove
                              </motion.button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Cart Summary Panel */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="lg:sticky lg:top-8 self-start"
                >
                  <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                    {/* Summary Header */}
                    <div className="p-6 border-b border-gray-200">
                      <h2 className="text-xl font-bold text-gray-900 mb-2">
                        Order Summary
                      </h2>
                      <p className="text-sm text-gray-600">
                        {activeCartItems.length} item{activeCartItems.length !== 1 ? 's' : ''} in cart
                      </p>
                    </div>

                    {/* Price Breakdown */}
                    <div className="p-6 space-y-4">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Subtotal</span>
                        <span className="font-medium">${calculateSubtotal.toFixed(2)}</span>
                      </div>

                      {calculateDiscount > 0 && (
                        <div className="flex justify-between text-green-600">
                          <span>Discount</span>
                          <span className="font-medium">-${calculateDiscount.toFixed(2)}</span>
                        </div>
                      )}

                      <div className="flex justify-between">
                        <span className="text-gray-600">Delivery</span>
                        <span className={`font-medium ${deliveryCharge === 0 ? 'text-green-600' : ''}`}>
                          {deliveryCharge === 0 ? 'FREE' : `$${deliveryCharge.toFixed(2)}`}
                        </span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-gray-600">Tax (8.5%)</span>
                        <span className="font-medium">${calculateTax.toFixed(2)}</span>
                      </div>

                      {/* Promo Code Section */}
                      <div className="pt-4 border-t border-gray-200">
                        {!appliedPromo ? (
                          <div>
                            {!showPromoInput ? (
                              <button
                                onClick={() => setShowPromoInput(true)}
                                className="flex items-center text-blue-600 hover:text-blue-700 text-sm"
                              >
                                <Tag className="w-4 h-4 mr-2" />
                                Have a promo code?
                              </button>
                            ) : (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                className="space-y-2"
                              >
                                <div className="flex gap-2">
                                  <input
                                    type="text"
                                    value={promoCode}
                                    onChange={(e) => setPromoCode(e.target.value)}
                                    placeholder="Enter promo code"
                                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                                  />
                                  <button
                                    onClick={applyPromoCode}
                                    className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700"
                                  >
                                    Apply
                                  </button>
                                </div>
                                <div className="text-xs text-gray-500">
                                  Try: SAVE10, WELCOME15, FLASH20
                                </div>
                              </motion.div>
                            )}
                          </div>
                        ) : (
                          <div className="flex items-center justify-between p-2 bg-green-50 rounded-lg">
                            <div className="flex items-center">
                              <Check className="w-4 h-4 text-green-600 mr-2" />
                              <span className="text-green-700">
                                {appliedPromo.code} applied ({appliedPromo.discount}% off)
                              </span>
                            </div>
                            <button
                              onClick={() => setAppliedPromo(null)}
                              className="text-gray-400 hover:text-gray-600"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Grand Total */}
                      <div className="pt-4 border-t border-gray-200">
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-bold text-gray-900">Total</span>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-gray-900">
                              ${grandTotal.toFixed(2)}
                            </div>
                            <div className="text-sm text-gray-500">
                              Including all taxes
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Checkout Button */}
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => navigate('/checkout')}
                        className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center mt-6"
                      >
                        <Lock className="w-5 h-5 mr-2" />
                        Proceed to Checkout
                      </motion.button>

                      {/* Continue Shopping */}
                      <button
                        onClick={() => navigate('/')}
                        className="w-full py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center mt-3"
                      >
                        <ArrowLeft className="w-5 h-5 mr-2" />
                        Continue Shopping
                      </button>

                      {/* Security Badges */}
                      <div className="pt-6 border-t border-gray-200">
                        <div className="flex items-center justify-center gap-6">
                          <div className="flex flex-col items-center">
                            <Shield className="w-8 h-8 text-gray-400 mb-1" />
                            <span className="text-xs text-gray-500">Secure</span>
                          </div>
                          <div className="flex flex-col items-center">
                            <CreditCard className="w-8 h-8 text-gray-400 mb-1" />
                            <span className="text-xs text-gray-500">Safe Payment</span>
                          </div>
                          <div className="flex flex-col items-center">
                            <Globe className="w-8 h-8 text-gray-400 mb-1" />
                            <span className="text-xs text-gray-500">Worldwide</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Delivery Information */}
                  <div className="mt-4 bg-white rounded-xl border border-gray-200 p-6">
                    <h3 className="font-bold text-gray-900 mb-4 flex items-center">
                      <Truck className="w-5 h-5 mr-2 text-blue-600" />
                      Delivery Information
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-center text-sm">
                        <Package className="w-4 h-4 mr-2 text-gray-400" />
                        <span>Free shipping on orders over $50</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <Clock className="w-4 h-4 mr-2 text-gray-400" />
                        <span>Estimated delivery: 2-5 business days</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <RefreshCw className="w-4 h-4 mr-2 text-gray-400" />
                        <span>30-day return policy</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}

            {/* Saved for Later Section */}
            {savedItems.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-12"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900">
                    Saved for Later ({savedItems.length})
                  </h2>
                  <Heart className="w-6 h-6 text-pink-500" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {savedItems.map((item) => (
                    <motion.div
                      key={item.id}
                      whileHover={{ y: -5 }}
                      className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-sm transition-shadow"
                    >
                      <div className="h-40 bg-gray-100">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2 text-sm">
                          {item.name}
                        </h3>
                        <p className="text-gray-600 text-xs mb-2">{item.brand}</p>

                        <div className="flex items-center justify-between mb-3">
                          <span className="font-bold text-gray-900">
                            ${(item.price * (1 - item.discount / 100)).toFixed(2)}
                          </span>
                          {item.discount > 0 && (
                            <span className="text-xs px-2 py-1 bg-red-100 text-red-600 rounded">
                              -{item.discount}%
                            </span>
                          )}
                        </div>

                        <div className="flex gap-2">
                          <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={() => toggleSaveForLater(item.id)}
                            className="flex-1 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                          >
                            Move to Cart
                          </motion.button>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="p-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default AddToCart;