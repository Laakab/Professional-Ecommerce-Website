import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import {
  CreditCard,
  Wallet,
  Building,
  DollarSign,
  Lock,
  Shield,
  CheckCircle,
  AlertCircle,
  X,
  Check,
  ShoppingCart,
  Package,
  Truck,
  Calendar,
  User,
  Smartphone,
  MapPin,
  RefreshCw,
  ArrowLeft,
  Eye,
  EyeOff,
  Key
} from 'lucide-react';

const Payment = () => {
  const { checkoutId } = useParams();
  const navigate = useNavigate();
  const [checkoutData, setCheckoutData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user'));

  const [selectedMethod, setSelectedMethod] = useState('card');
  const [cardDetails, setCardDetails] = useState({
    name: '',
    number: '',
    expiry: '',
    cvv: '',
    saveCard: false
  });
  const [billingAddress, setBillingAddress] = useState({
    sameAsShipping: true,
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: ''
  });
  const [showCvv, setShowCvv] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: '' });

  useEffect(() => {
    const fetchCheckoutData = async () => {
      if (!user) {
        navigate('/login');
        return;
      }
      try {
        const response = await fetch(`/api/checkout/${checkoutId}`);
        const data = await response.json();
        if (data.success) {
          setCheckoutData(data.checkout);
          setSelectedMethod(data.checkout.paymentMethod || 'card');
        } else {
          showToast(data.message || 'Failed to fetch order details', 'error');
          setTimeout(() => navigate('/cart'), 2000);
        }
      } catch (error) {
        console.error("Error fetching checkout data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCheckoutData();
  }, [checkoutId, navigate]);

  const showToast = (message, type) => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: '' }), 3000);
  };

  const handleCardInput = (field, value) => {
    let formattedValue = value;
    if (field === 'number') {
      formattedValue = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '').match(/.{1,4}/g)?.join(' ') || value;
    } else if (field === 'expiry') {
      formattedValue = value.replace(/\D/g, '').replace(/^(\d{2})(\d{0,2})/, '$1/$2').slice(0, 5);
    } else if (field === 'cvv') {
      formattedValue = value.replace(/\D/g, '').slice(0, 4);
    }
    setCardDetails(prev => ({ ...prev, [field]: formattedValue }));
    if (formErrors[field]) setFormErrors(prev => ({ ...prev, [field]: '' }));
  };

  const validateForm = () => {
    const errors = {};
    if (selectedMethod === 'card') {
      if (!cardDetails.name.trim()) errors.name = 'Cardholder name is required';
      if (!cardDetails.number.trim()) errors.number = 'Card number is required';
      else if (cardDetails.number.replace(/\s/g, '').length !== 16) errors.number = 'Must be 16 digits';
      if (!cardDetails.expiry.trim()) errors.expiry = 'Expiry required';
      if (!cardDetails.cvv.trim()) errors.cvv = 'CVV required';
    }
    return errors;
  };

  const handlePayment = async () => {
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      showToast('Please fix the errors in the form', 'error');
      return;
    }

    setIsProcessing(true);
    try {
      const payload = {
        customerId: user._id,
        checkoutId,
        method: selectedMethod,
        amount: checkoutData.total,
        cardDetails: selectedMethod === 'card' ? {
          name: cardDetails.name,
          number: cardDetails.number
        } : undefined
      };

      const response = await fetch('/api/payment/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (data.success) {
        showToast('Payment successful! Finalizing order...', 'success');

        // Create Customer Order
        const orderResponse = await fetch('/api/customer-order/create', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            customerId: user._id,
            checkoutId,
            paymentId: data.payment._id
          })
        });

        const orderData = await orderResponse.json();

        if (orderData.success) {
          // Clear cart
          await fetch(`/api/cart/clear/${user._id}`, { method: 'DELETE' });
          setTimeout(() => navigate(`/success/${orderData.order._id}`), 1500);
        } else {
          showToast('Failed to create order record', 'error');
        }
      } else {
        showToast(data.message || 'Payment failed', 'error');
      }
    } catch (error) {
      console.error("Error processing payment:", error);
      showToast('An error occurred during payment', 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  const paymentMethods = [
    { id: 'card', name: 'Credit/Debit Card', icon: CreditCard, description: 'Secure card payment' },
    { id: 'cod', name: 'Cash on Delivery', icon: DollarSign, description: 'Pay when you receive' },
    { id: 'paypal', name: 'PayPal', icon: Wallet, description: 'Pay via PayPal' }
  ];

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
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <CreditCard className="w-8 h-8 text-blue-600 mr-3" />
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Payment</h1>
              <p className="text-gray-600">Complete your purchase securely</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h2 className="text-xl font-bold mb-6 flex items-center">
                <Wallet className="w-6 h-6 mr-2 text-blue-600" /> Select Payment Method
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {paymentMethods.map((method) => (
                  <label
                    key={method.id}
                    className={`p-4 border-2 rounded-xl cursor-pointer transition-all flex items-start ${selectedMethod === method.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                      }`}
                  >
                    <input type="radio" className="sr-only" checked={selectedMethod === method.id} onChange={() => setSelectedMethod(method.id)} />
                    <method.icon className={`w-6 h-6 mr-4 ${selectedMethod === method.id ? 'text-blue-600' : 'text-gray-400'}`} />
                    <div>
                      <h3 className="font-bold">{method.name}</h3>
                      <p className="text-sm text-gray-500">{method.description}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {selectedMethod === 'card' && (
              <div className="bg-white rounded-2xl border border-gray-200 p-6">
                <h2 className="text-xl font-bold mb-6 flex items-center">
                  <CreditCard className="w-6 h-6 mr-2 text-blue-600" /> Card Details
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Cardholder Name</label>
                    <input type="text" value={cardDetails.name} onChange={(e) => handleCardInput('name', e.target.value)} className="w-full p-3 border rounded-lg" placeholder="John Doe" />
                    {formErrors.name && <p className="text-red-500 text-xs mt-1">{formErrors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Card Number</label>
                    <input type="text" value={cardDetails.number} onChange={(e) => handleCardInput('number', e.target.value)} className="w-full p-3 border rounded-lg" placeholder="0000 0000 0000 0000" />
                    {formErrors.number && <p className="text-red-500 text-xs mt-1">{formErrors.number}</p>}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Expiry</label>
                      <input type="text" value={cardDetails.expiry} onChange={(e) => handleCardInput('expiry', e.target.value)} className="w-full p-3 border rounded-lg" placeholder="MM/YY" />
                      {formErrors.expiry && <p className="text-red-500 text-xs mt-1">{formErrors.expiry}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">CVV</label>
                      <input type="password" value={cardDetails.cvv} onChange={(e) => handleCardInput('cvv', e.target.value)} className="w-full p-3 border rounded-lg" placeholder="123" />
                      {formErrors.cvv && <p className="text-red-500 text-xs mt-1">{formErrors.cvv}</p>}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {selectedMethod === 'cod' && (
              <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6">
                <h3 className="font-bold text-blue-800 mb-2">Cash on Delivery</h3>
                <p className="text-blue-600 italic">Pay with cash when your package arrives at your doorstep.</p>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-gray-200 p-6 sticky top-8">
              <h2 className="text-xl font-bold mb-4 flex items-center">
                <Package className="w-6 h-6 mr-2 text-blue-600" /> Order Summary
              </h2>
              <div className="space-y-3 pb-4 border-b">
                <div className="flex justify-between"><span>Subtotal</span><span>${checkoutData.subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between text-green-600"><span>Discount</span><span>-${checkoutData.discount.toFixed(2)}</span></div>
                <div className="flex justify-between"><span>Delivery</span><span>${checkoutData.deliveryCost.toFixed(2)}</span></div>
                <div className="flex justify-between"><span>Tax</span><span>${checkoutData.tax.toFixed(2)}</span></div>
              </div>
              <div className="flex justify-between font-bold text-xl py-4">
                <span>Total</span><span>${checkoutData.total.toFixed(2)}</span>
              </div>
              <button
                onClick={handlePayment}
                disabled={isProcessing}
                className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 disabled:bg-gray-400 mt-4 flex items-center justify-center"
              >
                {isProcessing ? <RefreshCw className="animate-spin mr-2" /> : <Lock className="mr-2" />}
                Complete Payment
              </button>
              <div className="mt-4 flex items-center justify-center text-gray-500 text-sm">
                <Shield className="w-4 h-4 mr-1" /> Secure 256-bit SSL Encryption
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;