import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  RefreshCw,
  CheckCircle,
  XCircle,
  User,
  ShoppingBag,
  Shield,
  Key,
  Smartphone,
  CreditCard,
  Package,
  Truck,
  Headphones,
  Sparkles,
  ArrowRight,
  Lock as LockIcon
} from 'lucide-react';
import { FaGoogle, FaFacebook, FaApple } from 'react-icons/fa';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    password: '',
    captcha: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [captchaText, setCaptchaText] = useState('');
  const [isHumanVerified, setIsHumanVerified] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [loginAttempts, setLoginAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [verificationActivity, setVerificationActivity] = useState(0);
  const [activeTab, setActiveTab] = useState('email'); // 'email' or 'phone'

  const captchaCanvasRef = useRef(null);
  const activityTimeoutRef = useRef(null);
  const mouseMoveRef = useRef(0);
  const keyPressRef = useRef(0);

  const features = [
    { icon: ShoppingBag, text: 'Fast Shopping', color: 'text-purple-600' },
    { icon: Package, text: 'Free Delivery', color: 'text-emerald-600' },
    { icon: Shield, text: 'Secure Payment', color: 'text-blue-600' },
    { icon: Headphones, text: '24/7 Support', color: 'text-amber-600' }
  ];

  const socialLogins = [
    { icon: FaGoogle, label: 'Google', color: 'hover:bg-red-50 border-red-200 text-red-600' },
    { icon: FaFacebook, label: 'Facebook', color: 'hover:bg-blue-50 border-blue-200 text-blue-600' },
    { icon: FaApple, label: 'Apple', color: 'hover:bg-gray-50 border-gray-200 text-gray-600' }
  ];

  const generateCaptcha = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz0123456789';
    let captcha = '';
    for (let i = 0; i < 6; i++) {
      captcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaText(captcha);
    return captcha;
  };

  const drawCaptcha = (text) => {
    const canvas = captchaCanvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Gradient background
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#f0f9ff');
    gradient.addColorStop(1, '#e0f2fe');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw characters
    const chars = text.split('');
    chars.forEach((char, index) => {
      ctx.save();
      ctx.font = `bold ${28 + Math.random() * 6}px 'Segoe UI', Arial, sans-serif`;
      ctx.fillStyle = `hsl(${220 + Math.random() * 40}, 70%, ${30 + Math.random() * 20}%)`;
      ctx.translate(25 + index * 45, 40);
      ctx.rotate((Math.random() - 0.5) * 0.3);
      ctx.fillText(char, 0, 0);

      ctx.strokeStyle = 'rgba(255,255,255,0.8)';
      ctx.lineWidth = 2;
      ctx.strokeText(char, 0, 0);
      ctx.restore();
    });

    // Add decorative lines
    for (let i = 0; i < 15; i++) {
      ctx.beginPath();
      ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.strokeStyle = `rgba(59, 130, 246, ${0.1 + Math.random() * 0.1})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Add subtle dots
    for (let i = 0; i < 30; i++) {
      ctx.beginPath();
      ctx.arc(
        Math.random() * canvas.width,
        Math.random() * canvas.height,
        Math.random() * 1.5,
        0,
        Math.PI * 2
      );
      ctx.fillStyle = `rgba(37, 99, 235, ${0.2})`;
      ctx.fill();
    }
  };

  useEffect(() => {
    const captcha = generateCaptcha();
    drawCaptcha(captcha);

    const handleMouseMove = () => {
      mouseMoveRef.current++;
      setVerificationActivity(prev => Math.min(100, prev + 0.5));
    };

    const handleKeyPress = () => {
      keyPressRef.current++;
      setVerificationActivity(prev => Math.min(100, prev + 1));
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('keypress', handleKeyPress);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('keypress', handleKeyPress);
      if (activityTimeoutRef.current) {
        clearInterval(activityTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (verificationActivity >= 15) {
      setIsHumanVerified(true);
    }
  }, [verificationActivity]);

  useEffect(() => {
    if (loginAttempts >= 3) {
      setIsLocked(true);
      setTimeout(() => {
        setIsLocked(false);
        setLoginAttempts(0);
      }, 30000);
    }
  }, [loginAttempts]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleCaptchaPaste = (e) => {
    e.preventDefault();
    setErrors(prev => ({
      ...prev,
      captcha: 'Pasting is not allowed in CAPTCHA field'
    }));
  };

  const handleRefreshCaptcha = () => {
    const newCaptcha = generateCaptcha();
    drawCaptcha(newCaptcha);
    setFormData(prev => ({ ...prev, captcha: '' }));
    setErrors(prev => ({ ...prev, captcha: '' }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (activeTab === 'email') {
      if (!formData.email.trim()) {
        newErrors.email = 'Email is required';
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = 'Please enter a valid email address';
      }
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!formData.captcha) {
      newErrors.captcha = 'CAPTCHA is required';
    } else if (formData.captcha !== captchaText) {
      newErrors.captcha = 'CAPTCHA does not match';
    }

    if (!isHumanVerified) {
      newErrors.verification = 'Please verify you are human';
    }

    if (isLocked) {
      newErrors.general = 'Too many failed attempts. Please wait 30 seconds.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      setLoginAttempts(prev => prev + 1);
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Store user data in localStorage
        localStorage.setItem('user', JSON.stringify(data));

        // Role-based redirection
        const role = data.role;
        if (role === 'admin') {
          window.location.href = '/admin-dashboard';
        } else if (role === 'seller') {
          window.location.href = '/store-dashboard';
        } else if (role === 'delivery') {
          window.location.href = '/deliver-dashboard';
        } else {
          window.location.href = '/';
        }
      } else {
        setErrors({ general: data.message || 'Login failed. Invalid credentials.' });
        setLoginAttempts(prev => prev + 1);
        handleRefreshCaptcha();
      }
    } catch (error) {
      console.error('Login Error:', error);
      setErrors({ general: 'Server error. Please check if the backend is running.' });
    } finally {
      setIsLoading(false);
    }
  };

  const isFormValid = (activeTab === 'email' ? formData.email : formData.phone) &&
    formData.password &&
    formData.captcha &&
    isHumanVerified &&
    !isLocked;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center p-4 md:p-6 lg:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-4xl"
      >
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
          <div className="p-8 md:p-10 lg:p-12">
            <div className="text-center mb-8">
              <motion.h2
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-2xl md:text-3xl font-bold text-gray-900 mb-2"
              >
                Sign In
              </motion.h2>
              <p className="text-gray-600">Access your account and continue shopping</p>
            </div>



            {/* Error Messages */}
            <AnimatePresence>
              {errors.general && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl"
                >
                  <div className="flex items-start space-x-3">
                    <XCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-medium text-red-800">{errors.general}</span>
                      {isLocked && (
                        <p className="text-sm text-red-600 mt-1">
                          Try again in 30 seconds or reset your password
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* First Column - Email & Password */}
                <div className="space-y-6">
                  {/* Login Tabs */}
                  <div>
                    <div className="flex space-x-1 p-1 bg-gray-100 rounded-xl">
                      <button
                        type="button"
                        onClick={() => setActiveTab('email')}
                        className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all duration-200 ${activeTab === 'email'
                          ? 'bg-white text-blue-600 shadow-md'
                          : 'text-gray-600 hover:text-gray-900'
                          }`}
                      >
                        <div className="flex items-center justify-center space-x-2">
                          <Mail className="w-4 h-4" />
                          <span>Email</span>
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('phone')}
                        className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all duration-200 ${activeTab === 'phone'
                          ? 'bg-white text-blue-600 shadow-md'
                          : 'text-gray-600 hover:text-gray-900'
                          }`}
                      >
                        <div className="flex items-center justify-center space-x-2">
                          <Smartphone className="w-4 h-4" />
                          <span>Phone</span>
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Email/Phone Input */}
                  {activeTab === 'email' ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      key="email-input"
                    >
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none transition-all duration-200 ${errors.email
                            ? 'border-red-300 focus:border-red-500 focus:ring-red-100'
                            : 'border-gray-200 hover:border-gray-300'
                            }`}
                          placeholder="you@example.com"
                          disabled={isLocked}
                        />
                      </div>
                      {errors.email && (
                        <motion.p
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-2 text-sm text-red-600 flex items-center space-x-1"
                        >
                          <XCircle className="w-4 h-4" />
                          <span>{errors.email}</span>
                        </motion.p>
                      )}
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      key="phone-input"
                    >
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <div className="relative">
                        <Smartphone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none transition-all duration-200 hover:border-gray-300"
                          placeholder="+1 (555) 123-4567"
                          disabled={isLocked}
                        />
                      </div>
                    </motion.div>
                  )}

                  {/* Password Input */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-sm font-medium text-gray-700">
                        Password
                      </label>
                      <Link
                        to="/forgot-password"
                        className="text-sm text-blue-600 hover:text-blue-800 hover:underline transition-colors duration-200"
                      >
                        Forgot password?
                      </Link>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        className={`w-full pl-10 pr-12 py-3 border-2 rounded-xl focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none transition-all duration-200 ${errors.password
                          ? 'border-red-300 focus:border-red-500 focus:ring-red-100'
                          : 'border-gray-200 hover:border-gray-300'
                          }`}
                        placeholder="••••••••"
                        disabled={isLocked}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
                      >
                        {showPassword ? (
                          <EyeOff className="w-5 h-5" />
                        ) : (
                          <Eye className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                    {errors.password && (
                      <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-2 text-sm text-red-600 flex items-center space-x-1"
                      >
                        <XCircle className="w-4 h-4" />
                        <span>{errors.password}</span>
                      </motion.p>
                    )}
                  </div>

                  {/* Social Login Buttons */}
                  <div className="mb-8">
                    <div className="grid grid-cols-3 gap-3">
                      {socialLogins.map((social, index) => (
                        <motion.button
                          key={index}
                          type="button"
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.98 }}
                          className={`p-2 border rounded-xl flex flex-col items-center justify-center transition-all duration-200 ${social.color}`}
                        >
                          <social.icon className="w-5 h-5 mb-2" />
                          <span className="text-xs font-medium">{social.label}</span>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Second Column - Human Verification & CAPTCHA */}
                <div className="space-y-6">
                  {/* Human Verification */}
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-xl border border-blue-100">
                    <div className="flex items-center justify-between mb-13">
                      <div className="flex items-center space-x-2">
                        <Shield className="w-5 h-5 text-blue-600" />
                        <span className="text-sm font-medium text-gray-700">
                          Human Verification
                        </span>
                      </div>
                      <div className="flex items-center text-xs text-gray-500">
                        <span>Activity: {Math.min(100, Math.round(verificationActivity))}%</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 mb-2">
                      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${verificationActivity}%` }}
                          transition={{ type: "spring", stiffness: 100 }}
                          className={`h-full ${isHumanVerified
                            ? 'bg-gradient-to-r from-emerald-400 to-emerald-500'
                            : 'bg-gradient-to-r from-blue-400 to-indigo-500'
                            }`}
                        />
                      </div>
                      {isHumanVerified ? (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring" }}
                        >
                          <CheckCircle className="w-5 h-5 text-emerald-500" />
                        </motion.div>
                      ) : (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        >
                          <RefreshCw className="w-5 h-5 text-gray-400" />
                        </motion.div>
                      )}
                    </div>

                    <div className="text-xs text-gray-500 flex items-center justify-between">
                      <span>
                        {isHumanVerified
                          ? '✓ Verified as human'
                          : 'Move mouse or type to verify human activity'}
                      </span>
                      {!isHumanVerified && (
                        <span className="text-blue-600 animate-pulse">
                          <Sparkles className="w-3 h-3 inline mr-1" />
                          Active
                        </span>
                      )}
                    </div>
                  </div>

                  {/* CAPTCHA Section */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium text-gray-700">
                        Security CAPTCHA
                      </label>
                      <button
                        type="button"
                        onClick={handleRefreshCaptcha}
                        className="flex items-center text-sm text-blue-600 hover:text-blue-800 transition-colors duration-200"
                      >
                        <RefreshCw className="w-4 h-4 mr-1" />
                        Refresh
                      </button>
                    </div>

                    <motion.div
                      whileHover={{ scale: 1.01 }}
                      className=" from-slate-900 to-gray-900 p-4 rounded-xl shadow-inner"
                    >
                      <canvas
                        ref={captchaCanvasRef}
                        width="320"
                        height="80"
                        className="w-full h-10 rounded-lg"
                        onContextMenu={(e) => e.preventDefault()}
                      />
                    </motion.div>

                    <div className="relative">
                      <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        name="captcha"
                        value={formData.captcha}
                        onChange={handleInputChange}
                        onPaste={handleCaptchaPaste}
                        className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-blue-200 focus:border-blue-500 outline-none transition-all duration-200 ${errors.captcha
                          ? 'border-red-300 focus:border-red-500 focus:ring-red-100'
                          : 'border-gray-200 hover:border-gray-300'
                          }`}
                        placeholder="Type the characters above"
                        autoComplete="off"
                        disabled={isLocked}
                      />
                    </div>
                    {errors.captcha && (
                      <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-sm text-red-600 flex items-center space-x-1"
                      >
                        <XCircle className="w-4 h-4" />
                        <span>{errors.captcha}</span>
                      </motion.p>
                    )}
                  </div>
                </div>
              </div>

              {/* Submit Button - Full Width Below Columns */}
              <div className="mt-8">
                <motion.button
                  type="submit"
                  disabled={!isFormValid || isLoading || isLocked}
                  whileHover={isFormValid && !isLocked ? { scale: 1.02 } : {}}
                  whileTap={isFormValid && !isLocked ? { scale: 0.98 } : {}}
                  className={`w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-200 ${isFormValid && !isLocked
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:shadow-xl text-white shadow-lg'
                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                    }`}
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center space-x-2">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        <RefreshCw className="w-5 h-5" />
                      </motion.div>
                      <span>Signing In...</span>
                    </div>
                  ) : isLocked ? (
                    <div className="flex items-center justify-center space-x-2">
                      <LockIcon className="w-5 h-5" />
                      <span>Account Locked (30s)</span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center space-x-2">
                      <span>Sign In</span>
                      <motion.div
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <ArrowRight className="w-5 h-5" />
                      </motion.div>
                    </div>
                  )}
                </motion.button>
              </div>
            </form>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;