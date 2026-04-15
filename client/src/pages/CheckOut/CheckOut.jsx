import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  ShoppingCart,
  Truck,
  CreditCard,
  MapPin,
  User,
  Phone,
  Mail,
  Globe,
  Package,
  CheckCircle,
  AlertCircle,
  Lock,
  Plus,
  Minus,
  Trash2,
  X,
  Check,
  Clock,
  Home,
  ChevronDown,
  RefreshCw,
  ArrowLeft
} from 'lucide-react';

const CheckOut = () => {
  const navigate = useNavigate();
  const [orderItems, setOrderItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user'));

  const [shippingInfo, setShippingInfo] = useState({
    fullName: user ? user.fullName : '',
    phone: user ? user.phone : '',
    email: user ? user.email : '',
    country: '',
    state: '',
    city: '',
    address: user ? user.address : '',
    zipCode: '',
    addressType: 'home'
  });

  const [deliveryMethod, setDeliveryMethod] = useState('standard');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [showPromoInput, setShowPromoInput] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: '' });

  useEffect(() => {
    const fetchCartItems = async () => {
      if (!user) {
        setIsLoading(false);
        navigate('/login');
        return;
      }
      try {
        const response = await fetch(`/api/cart/${user._id}`);
        const data = await response.json();
        if (data.success) {
          const mappedItems = data.cartItems
            .filter(item => item.productId)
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
              deliveryEstimate: '2-5 days'
            }));
          setOrderItems(mappedItems);
        }
      } catch (error) {
        console.error("Error fetching cart items:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCartItems();
  }, [navigate]);

  const showToast = (message, type) => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: '' }), 3000);
  };

  const updateQuantity = async (id, change) => {
    const item = orderItems.find(i => i.id === id);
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
        setOrderItems(items =>
          items.map(i => i.id === id ? { ...i, quantity: newQuantity } : i)
        );
        showToast(`Quantity updated to ${newQuantity}`, 'success');
      }
    } catch (error) {
      console.error("Error updating quantity:", error);
    }
  };

  const removeItem = async (id) => {
    const item = orderItems.find(i => i.id === id);
    if (!item) return;

    try {
      const response = await fetch(`/api/cart/${item.dbId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        showToast(`${item.name} removed from order`, 'info');
        setOrderItems(items => items.filter(i => i.id !== id));
      }
    } catch (error) {
      console.error("Error removing item:", error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setShippingInfo(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!shippingInfo.fullName.trim()) errors.fullName = 'Full name is required';
    if (!shippingInfo.phone.trim()) errors.phone = 'Phone number is required';
    if (!shippingInfo.email.trim()) errors.email = 'Email is required';
    if (!/\S+@\S+\.\S+/.test(shippingInfo.email)) errors.email = 'Invalid email format';
    if (!shippingInfo.country.trim()) errors.country = 'Country is required';
    if (!shippingInfo.city.trim()) errors.city = 'City is required';
    if (!shippingInfo.address.trim()) errors.address = 'Address is required';
    if (!shippingInfo.zipCode.trim()) errors.zipCode = 'Zip code is required';

    return errors;
  };

  const calculateSubtotal = useMemo(() => {
    return orderItems.reduce((total, item) => {
      const discountedPrice = item.price * (1 - item.discount / 100);
      return total + (discountedPrice * item.quantity);
    }, 0);
  }, [orderItems]);

  const calculateDiscount = useMemo(() => {
    const itemDiscounts = orderItems.reduce((total, item) => {
      return total + (item.price * (item.discount / 100) * item.quantity);
    }, 0);

    const promoDiscount = appliedPromo
      ? calculateSubtotal * (appliedPromo.discount / 100)
      : 0;

    return itemDiscounts + promoDiscount;
  }, [orderItems, appliedPromo, calculateSubtotal]);

  const calculateTax = useMemo(() => {
    const taxableAmount = calculateSubtotal - calculateDiscount;
    return taxableAmount * 0.085; // 8.5% tax
  }, [calculateSubtotal, calculateDiscount]);

  const deliveryCost = useMemo(() => {
    if (deliveryMethod === 'express') return 15.99;
    return calculateSubtotal >= 50 ? 0 : 9.99;
  }, [deliveryMethod, calculateSubtotal]);

  const grandTotal = useMemo(() => {
    return calculateSubtotal - calculateDiscount + calculateTax + deliveryCost;
  }, [calculateSubtotal, calculateDiscount, calculateTax, deliveryCost]);

  const handlePlaceOrder = async () => {
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      showToast('Please fill in all required fields correctly', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        customerId: user._id,
        items: orderItems.map(item => ({
          productId: item.id,
          name: item.name,
          price: item.price * (1 - item.discount / 100),
          quantity: item.quantity,
          image: item.image
        })),
        shippingInfo,
        paymentMethod,
        deliveryMethod,
        subtotal: calculateSubtotal,
        discount: calculateDiscount,
        tax: calculateTax,
        deliveryCost,
        total: grandTotal
      };

      const response = await fetch('/api/checkout/place-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (data.success) {
        showToast('Order details saved! Redirecting to payment...', 'success');
        // Navigate to payment page with the checkout ID
        setTimeout(() => navigate(`/payment/${data.checkout._id}`), 1500);
      } else {
        showToast(data.message || 'Failed to place order', 'error');
      }
    } catch (error) {
      console.error("Error placing order:", error);
      showToast('An error occurred. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const progressSteps = ['Cart', 'Checkout', 'Payment', 'Success'];
  const currentStep = 1;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <RefreshCw className="w-8 h-8 text-blue-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <AnimatePresence>
        {toast.show && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg ${toast.type === 'success' ? 'bg-green-500' :
              toast.type === 'error' ? 'bg-red-500' : 'bg-blue-500'
              } text-white`}
          >
            <div className="flex items-center">
              {toast.type === 'success' && <CheckCircle className="w-5 h-5 mr-2" />}
              {toast.type === 'error' && <AlertCircle className="w-5 h-5 mr-2" />}
              <span>{toast.message}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center mb-6">
            <ShoppingCart className="w-8 h-8 text-blue-600 mr-3" />
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Checkout</h1>
              <p className="text-gray-600">Complete your purchase</p>
            </div>
          </div>

          <div className="relative">
            <div className="flex justify-between">
              {progressSteps.map((step, index) => (
                <div key={step} className="flex flex-col items-center relative z-10">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${index <= currentStep ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-400'
                    }`}>
                    {index < currentStep ? <Check className="w-5 h-5" /> : <span className="font-semibold">{index + 1}</span>}
                  </div>
                  <span className={`text-sm font-medium ${index <= currentStep ? 'text-blue-600' : 'text-gray-500'}`}>{step}</span>
                </div>
              ))}
            </div>
            <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200 -translate-y-1/2">
              <div className="h-full bg-blue-600 transition-all duration-300" style={{ width: `${(currentStep / (progressSteps.length - 1)) * 100}%` }} />
            </div>
          </div>
        </motion.div>

        {orderItems.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 text-center">
            <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Your checkout is empty</h2>
            <button onClick={() => navigate('/cart')} className="mt-4 px-8 py-3 bg-blue-600 text-white rounded-lg font-bold">Back to Cart</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
                <div className="p-6 border-b border-gray-200 font-bold text-xl flex items-center">
                  <Package className="w-6 h-6 mr-2 text-blue-600" /> Your Order
                </div>
                <div className="divide-y divide-gray-100">
                  {orderItems.map((item) => (
                    <div key={item.id} className="p-6 flex gap-4">
                      <img src={item.image} alt={item.name} className="w-20 h-20 rounded-lg object-cover" />
                      <div className="flex-1">
                        <h3 className="font-bold">{item.name}</h3>
                        <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                        <p className="font-bold mt-1">${(item.price * (1 - item.discount / 100) * item.quantity).toFixed(2)}</p>
                      </div>
                      <button onClick={() => removeItem(item.id)} className="text-red-500"><Trash2 className="w-5 h-5" /></button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-gray-200 p-6">
                <h2 className="text-xl font-bold mb-6 flex items-center text-gray-900">
                  <MapPin className="w-6 h-6 mr-2 text-blue-600" /> Shipping Details
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input type="text" name="fullName" value={shippingInfo.fullName} onChange={handleInputChange} placeholder="Full Name" className="p-3 border rounded-lg" />
                  <input type="tel" name="phone" value={shippingInfo.phone} onChange={handleInputChange} placeholder="Phone" className="p-3 border rounded-lg" />
                  <input type="email" name="email" value={shippingInfo.email} onChange={handleInputChange} placeholder="Email" className="p-3 border rounded-lg md:col-span-2" />
                  <input type="text" name="country" value={shippingInfo.country} onChange={handleInputChange} placeholder="Country" className="p-3 border rounded-lg" />
                  <input type="text" name="city" value={shippingInfo.city} onChange={handleInputChange} placeholder="City" className="p-3 border rounded-lg" />
                  <input type="text" name="address" value={shippingInfo.address} onChange={handleInputChange} placeholder="Street Address" className="p-3 border rounded-lg md:col-span-2" />
                  <input type="text" name="zipCode" value={shippingInfo.zipCode} onChange={handleInputChange} placeholder="ZIP Code" className="p-3 border rounded-lg" />
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-gray-200 p-6 sticky top-8">
                <h3 className="text-lg font-bold mb-4">Summary</h3>
                <div className="space-y-3 pb-4 border-b">
                  <div className="flex justify-between"><span>Subtotal</span><span>${calculateSubtotal.toFixed(2)}</span></div>
                  <div className="flex justify-between text-green-600"><span>Discount</span><span>-${calculateDiscount.toFixed(2)}</span></div>
                  <div className="flex justify-between"><span>Delivery</span><span>${deliveryCost.toFixed(2)}</span></div>
                  <div className="flex justify-between"><span>Tax</span><span>${calculateTax.toFixed(2)}</span></div>
                </div>
                <div className="flex justify-between font-bold text-xl py-4">
                  <span>Total</span><span>${grandTotal.toFixed(2)}</span>
                </div>
                <button
                  onClick={handlePlaceOrder}
                  disabled={isSubmitting}
                  className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 disabled:bg-gray-400 mt-4 flex items-center justify-center"
                >
                  {isSubmitting ? <RefreshCw className="animate-spin mr-2" /> : <Lock className="mr-2" />}
                  Place Order
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckOut;