import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  User,
  UserPlus,
  Mail,
  Lock,
  Phone,
  MapPin,
  Camera,
  Eye,
  EyeOff,
  Shield,
  Truck,
  Store,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  Upload,
  Building,
  CreditCard,
  Car,
  IdCard,
  Globe,
  Key
} from 'lucide-react';
import { FaUserTie, FaUserShield } from 'react-icons/fa';

const Signup = () => {
  const [role, setRole] = useState(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    phone: '',
    address: '',
    profileImage: null,
    adminSecret: '',
    shopName: '',
    shopAddress: '',
    businessType: '',
    taxNumber: '',
    vehicleType: '',
    licenseNumber: '',
    cnic: '',
    deliveryArea: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [profilePreview, setProfilePreview] = useState(null);
  const [adminVerified, setAdminVerified] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const roles = [
    { id: 'customer', label: 'Customer', icon: User, color: 'emerald', bgColor: 'bg-emerald-100', textColor: 'text-emerald-600' },
    { id: 'seller', label: 'Seller', icon: Store, color: 'blue', bgColor: 'bg-blue-100', textColor: 'text-blue-600' },
    { id: 'delivery', label: 'Delivery Boy', icon: Truck, color: 'amber', bgColor: 'bg-amber-100', textColor: 'text-amber-600' },
    { id: 'admin', label: 'Admin', icon: FaUserShield, color: 'rose', bgColor: 'bg-rose-100', textColor: 'text-rose-600' }
  ];

  const adminSecret = 'admin78610';

  useEffect(() => {
    if (formData.profileImage) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePreview(reader.result);
      };
      reader.readAsDataURL(formData.profileImage);
    } else {
      setProfilePreview(null);
    }
  }, [formData.profileImage]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';

    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';

    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.profileImage && role !== 'admin') newErrors.profileImage = 'Profile picture is required';

    if (role === 'seller') {
      if (!formData.shopName.trim()) newErrors.shopName = 'Shop name is required';
      if (!formData.shopAddress.trim()) newErrors.shopAddress = 'Shop address is required';
      if (!formData.taxNumber.trim()) newErrors.taxNumber = 'Tax number is required';
    }

    if (role === 'delivery') {
      if (!formData.vehicleType.trim()) newErrors.vehicleType = 'Vehicle type is required';
      if (!formData.licenseNumber.trim()) newErrors.licenseNumber = 'License number is required';
      if (!formData.cnic.trim()) newErrors.cnic = 'CNIC is required';
      if (!formData.deliveryArea.trim()) newErrors.deliveryArea = 'Delivery area is required';
    }

    if (role === 'admin' && !adminVerified) {
      if (!formData.adminSecret.trim()) newErrors.adminSecret = 'Admin secret is required';
      else if (formData.adminSecret !== adminSecret) newErrors.adminSecret = 'Invalid admin secret';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      if (file.size > 5 * 1024 * 1024) {
        setErrors({ ...errors, profileImage: 'Image size must be less than 5MB' });
        return;
      }
      setFormData({ ...formData, profileImage: file });
      setErrors({ ...errors, profileImage: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    const payload = {
      role,
      fullName: formData.fullName,
      email: formData.email,
      password: formData.password,
      phone: formData.phone,
      address: formData.address,
      ...(role === 'seller' && {
        shopName: formData.shopName,
        shopAddress: formData.shopAddress,
        businessType: formData.businessType,
        taxNumber: formData.taxNumber
      }),
      ...(role === 'delivery' && {
        vehicleType: formData.vehicleType,
        licenseNumber: formData.licenseNumber,
        cnic: formData.cnic,
        deliveryArea: formData.deliveryArea
      })
    };

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        alert(data.message || 'Signup successful!');
        // Redirect or clear form
        setRole(null);
        setFormData({
          fullName: '',
          email: '',
          password: '',
          phone: '',
          address: '',
          profileImage: null,
          adminSecret: '',
          shopName: '',
          shopAddress: '',
          businessType: '',
          taxNumber: '',
          vehicleType: '',
          licenseNumber: '',
          cnic: '',
          deliveryArea: ''
        });
      } else {
        alert(data.message || 'Signup failed. Please try again.');
      }
    } catch (error) {
      console.error('Signup Error:', error);
      alert('Signup failed. Please check if the server is running.');
    } finally {
      setIsSubmitting(false);
    }
  };


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));

    if (name === 'adminSecret') {
      setAdminVerified(value === adminSecret);
    }
  };

  const isFormValid = () => {
    const baseFields = formData.fullName && formData.email && formData.password &&
      formData.phone && formData.address;

    if (!baseFields) return false;
    if (role === 'admin' && !adminVerified) return false;
    if (role === 'seller') {
      return formData.shopName && formData.shopAddress && formData.taxNumber;
    }
    if (role === 'delivery') {
      return formData.vehicleType && formData.licenseNumber && formData.cnic && formData.deliveryArea;
    }
    return true;
  };

  const getCurrentRole = () => roles.find(r => r.id === role);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-4xl"
      >
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="md:flex">
            <div className="md:w-2/5 bg-gradient-to-br from-blue-600 to-purple-700 p-8 text-white">
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <h1 className="text-3xl font-bold mb-2">Sign_UP</h1>
                <p className="text-blue-100 mb-8">Premium E-Commerce Platform</p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-300" />
                    <span>Secure & Encrypted</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-300" />
                    <span>Fast Checkout</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-300" />
                    <span>24/7 Support</span>
                  </div>
                </div>

                <div className="mt-12">
                  <p className="text-blue-100 mb-4">Already have an account?</p>
                  <Link to="/login">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full py-3 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-colors flex items-center justify-center space-x-2"
                    >
                      <User className="w-5 h-5" />
                      <span className="font-medium">Sign In</span>
                    </motion.button>
                  </Link>
                </div>
              </motion.div>
            </div>

            <div className="md:w-3/5 p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Create Account</h2>

              <AnimatePresence mode="wait">
                {!role ? (
                  <motion.div
                    key="role-selection"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-6"
                  >
                    <p className="text-gray-600 mb-6">Select your role to continue</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {roles.map((roleItem) => {
                        const Icon = roleItem.icon;
                        const gradientClasses = {
                          emerald: 'from-emerald-500 to-emerald-600',
                          blue: 'from-blue-500 to-blue-600',
                          amber: 'from-amber-500 to-amber-600',
                          rose: 'from-rose-500 to-rose-600'
                        };

                        return (
                          <motion.button
                            key={roleItem.id}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setRole(roleItem.id)}
                            className={`p-6 rounded-xl bg-gradient-to-br ${gradientClasses[roleItem.color]} text-white shadow-lg hover:shadow-xl transition-shadow`}
                          >
                            <div className="flex flex-col items-center space-y-3">
                              <Icon className="w-10 h-10" />
                              <span className="text-lg font-semibold">{roleItem.label}</span>
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="signup-form"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <div className="flex items-center space-x-2">
                          <div className={getCurrentRole()?.bgColor + " p-2 rounded-lg"}>

                          </div>
                          <span className="text-lg font-semibold text-gray-800">
                            {getCurrentRole()?.label} Registration
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setRole(null);
                          setAdminVerified(false);
                        }}
                        className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                      >
                        Change Role
                      </button>
                    </div>

                    <AnimatePresence>
                      {role === 'admin' && !adminVerified && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="bg-rose-50 border border-rose-200 rounded-lg p-4"
                        >
                          <div className="flex items-start space-x-3">
                            <Shield className="w-5 h-5 text-rose-600 mt-0.5" />
                            <div>
                              <h3 className="font-semibold text-rose-800">Admin Verification Required</h3>
                              <p className="text-sm text-rose-600 mt-1">
                                Enter the admin secret password to continue
                              </p>
                            </div>
                          </div>

                          <div className="mt-4">
                            <div className="relative">
                              <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                              <input
                                type="password"
                                name="adminSecret"
                                value={formData.adminSecret}
                                onChange={handleChange}
                                placeholder="Enter admin secret password"
                                className={`w-full pl-10 pr-4 py-3 rounded-lg border ${errors.adminSecret ? 'border-rose-500' : 'border-gray-300'} focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none`}
                              />
                            </div>
                            {errors.adminSecret && (
                              <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="mt-2 text-sm text-rose-600 flex items-center space-x-1"
                              >
                                <AlertCircle className="w-4 h-4" />
                                <span>{errors.adminSecret}</span>
                              </motion.p>
                            )}
                            {adminVerified && (
                              <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="mt-2 text-sm text-emerald-600 flex items-center space-x-1"
                              >
                                <CheckCircle className="w-4 h-4" />
                                <span>Admin verification successful</span>
                              </motion.p>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <AnimatePresence>
                      {(role !== 'admin' || adminVerified) && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="space-y-6"
                        >
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Full Name *
                              </label>
                              <div className="relative">
                                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                <input
                                  type="text"
                                  name="fullName"
                                  value={formData.fullName}
                                  onChange={handleChange}
                                  className={`w-full pl-10 pr-4 py-3 rounded-lg border ${errors.fullName ? 'border-rose-500' : 'border-gray-300'} focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none`}
                                  placeholder="John Doe"
                                />
                              </div>
                              {errors.fullName && (
                                <p className="mt-2 text-sm text-rose-600">{errors.fullName}</p>
                              )}
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Email Address *
                              </label>
                              <div className="relative">
                                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                <input
                                  type="email"
                                  name="email"
                                  value={formData.email}
                                  onChange={handleChange}
                                  className={`w-full pl-10 pr-4 py-3 rounded-lg border ${errors.email ? 'border-rose-500' : 'border-gray-300'} focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none`}
                                  placeholder="john@example.com"
                                />
                              </div>
                              {errors.email && (
                                <p className="mt-2 text-sm text-rose-600">{errors.email}</p>
                              )}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Password *
                              </label>
                              <div className="relative">
                                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                <input
                                  type={showPassword ? "text" : "password"}
                                  name="password"
                                  value={formData.password}
                                  onChange={handleChange}
                                  className={`w-full pl-10 pr-12 py-3 rounded-lg border ${errors.password ? 'border-rose-500' : 'border-gray-300'} focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none`}
                                  placeholder="••••••••"
                                />
                                <button
                                  type="button"
                                  onClick={() => setShowPassword(!showPassword)}
                                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                              </div>
                              {errors.password && (
                                <p className="mt-2 text-sm text-rose-600">{errors.password}</p>
                              )}
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Phone Number *
                              </label>
                              <div className="relative">
                                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                <input
                                  type="tel"
                                  name="phone"
                                  value={formData.phone}
                                  onChange={handleChange}
                                  className={`w-full pl-10 pr-4 py-3 rounded-lg border ${errors.phone ? 'border-rose-500' : 'border-gray-300'} focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none`}
                                  placeholder="+1234567890"
                                />
                              </div>
                              {errors.phone && (
                                <p className="mt-2 text-sm text-rose-600">{errors.phone}</p>
                              )}
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Address *
                            </label>
                            <div className="relative">
                              <MapPin className="absolute left-3 top-4 text-gray-400 w-5 h-5" />
                              <textarea
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                rows="3"
                                className={`w-full pl-10 pr-4 py-3 rounded-lg border ${errors.address ? 'border-rose-500' : 'border-gray-300'} focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none`}
                                placeholder="Enter your complete address"
                              />
                            </div>
                            {errors.address && (
                              <p className="mt-2 text-sm text-rose-600">{errors.address}</p>
                            )}
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Profile Picture {role !== 'admin' && '*'}
                            </label>
                            <div className="flex items-center space-x-6">
                              <div className="relative">
                                {profilePreview ? (
                                  <motion.div
                                    initial={{ scale: 0.8 }}
                                    animate={{ scale: 1 }}
                                    className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-lg"
                                  >
                                    <img
                                      src={profilePreview}
                                      alt="Profile preview"
                                      className="w-full h-full object-cover"
                                    />
                                  </motion.div>
                                ) : (
                                  <div className="w-24 h-24 rounded-full bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center">
                                    <Camera className="w-8 h-8 text-gray-400" />
                                  </div>
                                )}
                              </div>

                              <div>
                                <label className="cursor-pointer">
                                  <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageUpload}
                                    className="hidden"
                                  />
                                  <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:shadow-lg transition-shadow flex items-center space-x-2"
                                  >
                                    <Upload className="w-5 h-5" />
                                    <span>Upload Photo</span>
                                  </motion.div>
                                </label>
                                <p className="mt-2 text-sm text-gray-500">
                                  JPG, PNG or GIF. Max 5MB.
                                  {role !== 'admin' && ' Required.'}
                                </p>
                                {errors.profileImage && (
                                  <p className="mt-2 text-sm text-rose-600">{errors.profileImage}</p>
                                )}
                              </div>
                            </div>
                          </div>

                          <AnimatePresence>
                            {role === 'seller' && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="bg-blue-50 border border-blue-200 rounded-xl p-6 space-y-6"
                              >
                                <div className="flex items-center space-x-3">
                                  <Store className="w-6 h-6 text-blue-600" />
                                  <h3 className="text-lg font-semibold text-blue-800">Shop Information</h3>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                  <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                      Shop Name *
                                    </label>
                                    <div className="relative">
                                      <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                      <input
                                        type="text"
                                        name="shopName"
                                        value={formData.shopName}
                                        onChange={handleChange}
                                        className={`w-full pl-10 pr-4 py-3 rounded-lg border ${errors.shopName ? 'border-rose-500' : 'border-gray-300'} focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none`}
                                        placeholder="My Awesome Shop"
                                      />
                                    </div>
                                    {errors.shopName && (
                                      <p className="mt-2 text-sm text-rose-600">{errors.shopName}</p>
                                    )}
                                  </div>

                                  <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                      Business Type
                                    </label>
                                    <select
                                      name="businessType"
                                      value={formData.businessType}
                                      onChange={handleChange}
                                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
                                    >
                                      <option value="">Select type</option>
                                      <option value="retail">Retail</option>
                                      <option value="wholesale">Wholesale</option>
                                      <option value="manufacturer">Manufacturer</option>
                                      <option value="dropshipping">Dropshipping</option>
                                    </select>
                                  </div>
                                </div>

                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Shop Address *
                                  </label>
                                  <div className="relative">
                                    <MapPin className="absolute left-3 top-4 text-gray-400 w-5 h-5" />
                                    <textarea
                                      name="shopAddress"
                                      value={formData.shopAddress}
                                      onChange={handleChange}
                                      rows="2"
                                      className={`w-full pl-10 pr-4 py-3 rounded-lg border ${errors.shopAddress ? 'border-rose-500' : 'border-gray-300'} focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none`}
                                      placeholder="Enter shop complete address"
                                    />
                                  </div>
                                  {errors.shopAddress && (
                                    <p className="mt-2 text-sm text-rose-600">{errors.shopAddress}</p>
                                  )}
                                </div>

                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Tax / Registration Number *
                                  </label>
                                  <div className="relative">
                                    <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                    <input
                                      type="text"
                                      name="taxNumber"
                                      value={formData.taxNumber}
                                      onChange={handleChange}
                                      className={`w-full pl-10 pr-4 py-3 rounded-lg border ${errors.taxNumber ? 'border-rose-500' : 'border-gray-300'} focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none`}
                                      placeholder="TAX-123456789"
                                    />
                                  </div>
                                  {errors.taxNumber && (
                                    <p className="mt-2 text-sm text-rose-600">{errors.taxNumber}</p>
                                  )}
                                </div>
                              </motion.div>
                            )}

                            {role === 'delivery' && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="bg-amber-50 border border-amber-200 rounded-xl p-6 space-y-6"
                              >
                                <div className="flex items-center space-x-3">
                                  <Truck className="w-6 h-6 text-amber-600" />
                                  <h3 className="text-lg font-semibold text-amber-800">Delivery Information</h3>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                  <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                      Vehicle Type *
                                    </label>
                                    <div className="relative">
                                      <Car className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                      <select
                                        name="vehicleType"
                                        value={formData.vehicleType}
                                        onChange={handleChange}
                                        className={`w-full pl-10 pr-4 py-3 rounded-lg border ${errors.vehicleType ? 'border-rose-500' : 'border-gray-300'} focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none`}
                                      >
                                        <option value="">Select vehicle</option>
                                        <option value="bike">Motorcycle</option>
                                        <option value="car">Car</option>
                                        <option value="scooter">Scooter</option>
                                        <option value="bicycle">Bicycle</option>
                                        <option value="van">Van</option>
                                      </select>
                                    </div>
                                    {errors.vehicleType && (
                                      <p className="mt-2 text-sm text-rose-600">{errors.vehicleType}</p>
                                    )}
                                  </div>

                                  <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                      License Number *
                                    </label>
                                    <div className="relative">
                                      <IdCard className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                      <input
                                        type="text"
                                        name="licenseNumber"
                                        value={formData.licenseNumber}
                                        onChange={handleChange}
                                        className={`w-full pl-10 pr-4 py-3 rounded-lg border ${errors.licenseNumber ? 'border-rose-500' : 'border-gray-300'} focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none`}
                                        placeholder="DL-123456789"
                                      />
                                    </div>
                                    {errors.licenseNumber && (
                                      <p className="mt-2 text-sm text-rose-600">{errors.licenseNumber}</p>
                                    )}
                                  </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                  <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                      CNIC / National ID *
                                    </label>
                                    <div className="relative">
                                      <IdCard className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                      <input
                                        type="text"
                                        name="cnic"
                                        value={formData.cnic}
                                        onChange={handleChange}
                                        className={`w-full pl-10 pr-4 py-3 rounded-lg border ${errors.cnic ? 'border-rose-500' : 'border-gray-300'} focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none`}
                                        placeholder="12345-6789012-3"
                                      />
                                    </div>
                                    {errors.cnic && (
                                      <p className="mt-2 text-sm text-rose-600">{errors.cnic}</p>
                                    )}
                                  </div>

                                  <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                      Delivery Area / City *
                                    </label>
                                    <div className="relative">
                                      <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                      <input
                                        type="text"
                                        name="deliveryArea"
                                        value={formData.deliveryArea}
                                        onChange={handleChange}
                                        className={`w-full pl-10 pr-4 py-3 rounded-lg border ${errors.deliveryArea ? 'border-rose-500' : 'border-gray-300'} focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none`}
                                        placeholder="New York, NY"
                                      />
                                    </div>
                                    {errors.deliveryArea && (
                                      <p className="mt-2 text-sm text-rose-600">{errors.deliveryArea}</p>
                                    )}
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>

                          <div className="pt-6">
                            <motion.button
                              type="submit"
                              disabled={!isFormValid() || isSubmitting}
                              whileHover={{ scale: isFormValid() ? 1.02 : 1 }}
                              whileTap={{ scale: isFormValid() ? 0.98 : 1 }}
                              className={`w-full py-4 rounded-xl font-semibold text-lg flex items-center justify-center space-x-2 transition-all ${isFormValid()
                                ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-xl text-white'
                                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                }`}
                            >
                              {isSubmitting ? (
                                <>
                                  <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                    className="w-6 h-6 border-2 border-white border-t-transparent rounded-full"
                                  />
                                  <span>Creating Account...</span>
                                </>
                              ) : (
                                <>
                                  <span>Create Account</span>
                                  <ArrowRight className="w-5 h-5" />
                                </>
                              )}
                            </motion.button>

                            <p className="mt-4 text-center text-sm text-gray-600">
                              By signing up, you agree to our{' '}
                              <a href="#" className="text-blue-600 hover:text-blue-800 font-medium">
                                Terms & Conditions
                              </a>{' '}
                              and{' '}
                              <a href="#" className="text-blue-600 hover:text-blue-800 font-medium">
                                Privacy Policy
                              </a>
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Signup;