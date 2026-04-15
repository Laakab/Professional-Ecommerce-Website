import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Upload,
  X,
  Check,
  AlertCircle,
  Type,
  FileText,
  Image as ImageIcon,
  Video,
  Link,
  Calendar,
  MousePointer,
  Monitor,
  Smartphone,
  Users,
  Eye,
  Star,
  TrendingUp,
  Target,
  Filter,
  Layers,
  Package,
  ArrowUpDown,
  RotateCcw,
  Save,
  Megaphone
} from 'lucide-react';

const Add_Ads = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [formData, setFormData] = useState({
    adTitle: '',
    adDescription: '',
    adType: '',
    adPlacement: '',
    targetProducts: [],
    targetCategories: [],
    adImage: null,
    adBannerImage: null,
    adVideoUrl: '',
    redirectUrl: '',
    ctaButtonText: '',
    startDate: '',
    endDate: '',
    displayPriority: 1,
    status: 'active',
    deviceTargeting: 'all',
    userTargeting: 'all',
    maxImpressions: '',
    maxClicks: '',
    highlightAd: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [adImagePreview, setAdImagePreview] = useState(null);
  const [adBannerPreview, setAdBannerPreview] = useState(null);
  const [toastMessage, setToastMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    if (isEditing) {
      fetchAd();
    }
  }, [id]);

  const fetchAd = async () => {
    try {
      const response = await fetch(`/api/admin/ads/${id}`);
      if (response.ok) {
        const data = await response.json();
        setFormData({
          adTitle: data.title || '',
          adDescription: data.description || '',
          adType: data.type || '',
          adPlacement: data.placement || '',
          targetProducts: data.targetProducts || [],
          targetCategories: data.targetCategories || [],
          adImage: null,
          adBannerImage: null,
          adVideoUrl: data.videoUrl || '',
          redirectUrl: data.link || '',
          ctaButtonText: data.ctaButtonText || '',
          startDate: data.startDate ? data.startDate.split('T')[0] : '',
          endDate: data.endDate ? data.endDate.split('T')[0] : '',
          displayPriority: data.displayPriority || 1,
          status: data.status || 'active',
          deviceTargeting: data.deviceTargeting || 'all',
          userTargeting: data.userTargeting || 'all',
          maxImpressions: data.maxImpressions || '',
          maxClicks: data.maxClicks || '',
          highlightAd: data.highlightAd || false
        });
        if (data.image) setAdImagePreview(data.image);
        if (data.bannerImage) setAdBannerPreview(data.bannerImage);
      } else {
        showToast('error', 'Failed to fetch ad data');
      }
    } catch (err) {
      console.error('Fetch Ad Error:', err);
      showToast('error', 'Error loading ad data');
    }
  };

  const adTypes = [
    { value: '', label: 'Select Ad Type' },
    { value: 'banner', label: 'Banner Ad', icon: ImageIcon },
    { value: 'popup', label: 'Popup Ad', icon: TrendingUp },
    { value: 'sidebar', label: 'Sidebar Ad', icon: Layers },
    { value: 'video', label: 'Video Ad', icon: Video },
    { value: 'interstitial', label: 'Interstitial Ad', icon: Monitor }
  ];

  const adPlacements = [
    { value: '', label: 'Select Placement' },
    { value: 'homepage', label: 'Homepage' },
    { value: 'category_page', label: 'Category Page' },
    { value: 'product_page', label: 'Product Page' },
    { value: 'checkout', label: 'Checkout Page' },
    { value: 'cart', label: 'Cart Page' },
    { value: 'search_results', label: 'Search Results' },
    { value: 'blog', label: 'Blog Posts' }
  ];

  const productOptions = [
    { id: 1, name: 'iPhone 15 Pro', price: '$999' },
    { id: 2, name: 'MacBook Air M2', price: '$1099' },
    { id: 3, name: 'Samsung Galaxy S24', price: '$799' },
    { id: 4, name: 'Nike Air Max', price: '$129' },
    { id: 5, name: 'Adidas Ultraboost', price: '$180' },
    { id: 6, name: 'Kitchen Mixer', price: '$299' },
    { id: 7, name: 'Smart TV 55"', price: '$699' },
    { id: 8, name: 'Wireless Earbuds', price: '$199' }
  ];

  const categoryOptions = [
    { id: 1, name: 'Electronics' },
    { id: 2, name: 'Fashion' },
    { id: 3, name: 'Home & Garden' },
    { id: 4, name: 'Sports & Outdoors' },
    { id: 5, name: 'Beauty & Health' },
    { id: 6, name: 'Books & Media' }
  ];

  const deviceOptions = [
    { value: 'all', label: 'All Devices' },
    { value: 'mobile', label: 'Mobile Only' },
    { value: 'desktop', label: 'Desktop Only' },
    { value: 'tablet', label: 'Tablet Only' }
  ];

  const userOptions = [
    { value: 'all', label: 'All Users' },
    { value: 'logged_in', label: 'Logged-in Users Only' },
    { value: 'guest', label: 'Guest Users Only' },
    { value: 'new_users', label: 'New Users Only' },
    { value: 'returning', label: 'Returning Customers' }
  ];

  const showToast = (type, text) => {
    setToastMessage({ type, text });
    setTimeout(() => {
      setToastMessage({ type: '', text: '' });
    }, 3000);
  };

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 30);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];

    if (!formData.startDate) {
      setFormData(prev => ({ ...prev, startDate: today }));
    }
    if (!formData.endDate) {
      setFormData(prev => ({ ...prev, endDate: tomorrowStr }));
    }

    if (!formData.ctaButtonText) {
      setFormData(prev => ({ ...prev, ctaButtonText: 'Shop Now' }));
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    if (type === 'file') {
      const file = files[0];
      if (file) {
        if (file.size > 10 * 1024 * 1024) {
          showToast('error', 'File size must be less than 10MB');
          return;
        }

        const previewUrl = URL.createObjectURL(file);
        if (name === 'adImage') {
          setAdImagePreview(previewUrl);
          setFormData(prev => ({ ...prev, [name]: file }));
        } else if (name === 'adBannerImage') {
          setAdBannerPreview(previewUrl);
          setFormData(prev => ({ ...prev, [name]: file }));
        }
      }
    } else if (type === 'checkbox') {
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleMultiSelect = (name, optionId) => {
    setFormData(prev => {
      const currentValues = prev[name];
      if (currentValues.includes(optionId)) {
        return { ...prev, [name]: currentValues.filter(id => id !== optionId) };
      } else {
        return { ...prev, [name]: [...currentValues, optionId] };
      }
    });
  };

  const handleRemoveImage = (type) => {
    if (type === 'ad') {
      if (adImagePreview) URL.revokeObjectURL(adImagePreview);
      setAdImagePreview(null);
      setFormData(prev => ({ ...prev, adImage: null }));
    } else {
      if (adBannerPreview) URL.revokeObjectURL(adBannerPreview);
      setAdBannerPreview(null);
      setFormData(prev => ({ ...prev, adBannerImage: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.adTitle.trim()) {
      newErrors.adTitle = 'Ad title is required';
    } else if (formData.adTitle.length < 3) {
      newErrors.adTitle = 'Ad title must be at least 3 characters';
    }

    if (!formData.adType) {
      newErrors.adType = 'Ad type is required';
    }

    if (!formData.adPlacement) {
      newErrors.adPlacement = 'Ad placement is required';
    }

    if (!formData.adImage && formData.adType !== 'video') {
      newErrors.adImage = 'Ad image is required';
    }

    if (!formData.redirectUrl.trim()) {
      newErrors.redirectUrl = 'Redirect URL is required';
    } else if (!formData.redirectUrl.startsWith('http')) {
      newErrors.redirectUrl = 'Please enter a valid URL starting with http:// or https://';
    }

    if (!formData.startDate) {
      newErrors.startDate = 'Start date is required';
    }

    if (!formData.endDate) {
      newErrors.endDate = 'End date is required';
    } else if (new Date(formData.endDate) < new Date(formData.startDate)) {
      newErrors.endDate = 'End date must be after start date';
    }

    if (formData.displayPriority < 1) {
      newErrors.displayPriority = 'Display priority must be at least 1';
    }

    if (formData.maxImpressions && parseInt(formData.maxImpressions) < 1) {
      newErrors.maxImpressions = 'Maximum impressions must be at least 1';
    }

    if (formData.maxClicks && parseInt(formData.maxClicks) < 1) {
      newErrors.maxClicks = 'Maximum clicks must be at least 1';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      showToast('error', 'Please fix the errors before submitting');
      return;
    }

    setIsSubmitting(true);

    try {
      // Get seller info from local storage
      const userStr = localStorage.getItem('user');
      let sellerId = null;
      let storeId = null;

      if (userStr) {
        const user = JSON.parse(userStr);
        sellerId = user._id || user.id;
        storeId = user.storeId || `store-${sellerId}`;
      }

      if (!sellerId) {
        throw new Error("User not authenticated. Please login again.");
      }

      const payload = {
        sellerId,
        storeId,
        title: formData.adTitle,
        description: formData.adDescription,
        type: formData.adType,
        placement: formData.adPlacement,
        targetProducts: formData.targetProducts,
        targetCategories: formData.targetCategories,
        image: adImagePreview || "",
        bannerImage: adBannerPreview || "",
        videoUrl: formData.adVideoUrl,
        link: formData.redirectUrl,
        ctaButtonText: formData.ctaButtonText,
        startDate: formData.startDate,
        endDate: formData.endDate,
        displayPriority: parseInt(formData.displayPriority),
        status: formData.status,
        deviceTargeting: formData.deviceTargeting,
        userTargeting: formData.userTargeting,
        maxImpressions: parseInt(formData.maxImpressions) || 0,
        maxClicks: parseInt(formData.maxClicks) || 0,
        highlightAd: formData.highlightAd
      };

      const response = await fetch(isEditing ? `/api/admin/ads/${id}` : '/api/admin/ads', {
        method: isEditing ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        showToast('success', isEditing ? 'Advertisement updated successfully!' : 'Advertisement created successfully!');
        if (!isEditing) {
          handleReset();
        } else {
          setTimeout(() => {
            navigate('/admin-dashboard/ads-table');
          }, 1500);
        }
      } else {
        showToast('error', data.message || `Failed to ${isEditing ? 'update' : 'create'} advertisement`);
      }
    } catch (error) {
      console.error('Add Ad Error:', error);
      showToast('error', error.message || 'Failed to create advertisement. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    if (adImagePreview) URL.revokeObjectURL(adImagePreview);
    if (adBannerPreview) URL.revokeObjectURL(adBannerPreview);

    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 30);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];

    setFormData({
      adTitle: '',
      adDescription: '',
      adType: '',
      adPlacement: '',
      targetProducts: [],
      targetCategories: [],
      adImage: null,
      adBannerImage: null,
      adVideoUrl: '',
      redirectUrl: '',
      ctaButtonText: 'Shop Now',
      startDate: today,
      endDate: tomorrowStr,
      displayPriority: 1,
      status: 'active',
      deviceTargeting: 'all',
      userTargeting: 'all',
      maxImpressions: '',
      maxClicks: '',
      highlightAd: false
    });

    setAdImagePreview(null);
    setAdBannerPreview(null);
    setErrors({});
    showToast('info', 'Form reset successfully');
  };

  const inputVariants = {
    focus: { scale: 1.01, transition: { duration: 0.2 } },
    blur: { scale: 1, transition: { duration: 0.2 } }
  };

  const buttonVariants = {
    hover: { scale: 1.05, transition: { duration: 0.2 } },
    tap: { scale: 0.95, transition: { duration: 0.1 } }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4 sm:px-6 lg:px-8">
      <AnimatePresence>
        {toastMessage.text && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg ${toastMessage.type === 'success' ? 'bg-green-500 text-white' :
              toastMessage.type === 'error' ? 'bg-red-500 text-white' :
                'bg-blue-500 text-white'
              }`}
          >
            <div className="flex items-center">
              {toastMessage.type === 'success' && <Check className="w-5 h-5 mr-2" />}
              {toastMessage.type === 'error' && <AlertCircle className="w-5 h-5 mr-2" />}
              <span className="font-medium">{toastMessage.text}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl mb-4">
            <Megaphone className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{isEditing ? 'Edit Advertisement' : 'Create New Advertisement'}</h1>
          <p className="text-gray-600">{isEditing ? 'Update the advertisement details' : 'Add advertisements to promote products and increase conversions'}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white rounded-2xl shadow-xl overflow-hidden"
        >
          <form onSubmit={handleSubmit} className="p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                    <Type className="w-5 h-5 mr-2 text-emerald-600" />
                    Advertisement Details
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Ad Title <span className="text-red-500">*</span>
                      </label>
                      <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                        <input
                          type="text"
                          name="adTitle"
                          value={formData.adTitle}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 rounded-lg border ${errors.adTitle ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors`}
                          placeholder="Enter advertisement title"
                        />
                      </motion.div>
                      <AnimatePresence>
                        {errors.adTitle && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-2 text-sm text-red-600 flex items-center"
                          >
                            <AlertCircle className="w-4 h-4 mr-1" />
                            {errors.adTitle}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Ad Description
                      </label>
                      <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                        <textarea
                          name="adDescription"
                          value={formData.adDescription}
                          onChange={handleInputChange}
                          rows="3"
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                          placeholder="Describe your advertisement..."
                        />
                      </motion.div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Ad Type <span className="text-red-500">*</span>
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                          <select
                            name="adType"
                            value={formData.adType}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-3 rounded-lg border ${errors.adType ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors`}
                          >
                            {adTypes.map((type) => (
                              <option key={type.value} value={type.value}>
                                {type.label}
                              </option>
                            ))}
                          </select>
                        </motion.div>
                        <AnimatePresence>
                          {errors.adType && (
                            <motion.p
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-2 text-sm text-red-600 flex items-center"
                            >
                              <AlertCircle className="w-4 h-4 mr-1" />
                              {errors.adType}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Placement <span className="text-red-500">*</span>
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                          <select
                            name="adPlacement"
                            value={formData.adPlacement}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-3 rounded-lg border ${errors.adPlacement ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors`}
                          >
                            {adPlacements.map((placement) => (
                              <option key={placement.value} value={placement.value}>
                                {placement.label}
                              </option>
                            ))}
                          </select>
                        </motion.div>
                        <AnimatePresence>
                          {errors.adPlacement && (
                            <motion.p
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-2 text-sm text-red-600 flex items-center"
                            >
                              <AlertCircle className="w-4 h-4 mr-1" />
                              {errors.adPlacement}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          CTA Button Text
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                          <input
                            type="text"
                            name="ctaButtonText"
                            value={formData.ctaButtonText}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                            placeholder="e.g., Shop Now, Learn More"
                          />
                        </motion.div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Redirect URL <span className="text-red-500">*</span>
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover" className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Link className="w-4 h-4 text-gray-400" />
                          </div>
                          <input
                            type="url"
                            name="redirectUrl"
                            value={formData.redirectUrl}
                            onChange={handleInputChange}
                            className={`w-full pl-10 pr-4 py-3 rounded-lg border ${errors.redirectUrl ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors`}
                            placeholder="https://example.com/product"
                          />
                        </motion.div>
                        <AnimatePresence>
                          {errors.redirectUrl && (
                            <motion.p
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-2 text-sm text-red-600 flex items-center"
                            >
                              <AlertCircle className="w-4 h-4 mr-1" />
                              {errors.redirectUrl}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                    <Target className="w-5 h-5 mr-2 text-emerald-600" />
                    Targeting & Scheduling
                  </h2>

                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Start Date <span className="text-red-500">*</span>
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover" className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Calendar className="w-4 h-4 text-gray-400" />
                          </div>
                          <input
                            type="date"
                            name="startDate"
                            value={formData.startDate}
                            onChange={handleInputChange}
                            className={`w-full pl-10 pr-4 py-3 rounded-lg border ${errors.startDate ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors`}
                          />
                        </motion.div>
                        <AnimatePresence>
                          {errors.startDate && (
                            <motion.p
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-2 text-sm text-red-600 flex items-center"
                            >
                              <AlertCircle className="w-4 h-4 mr-1" />
                              {errors.startDate}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          End Date <span className="text-red-500">*</span>
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover" className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Calendar className="w-4 h-4 text-gray-400" />
                          </div>
                          <input
                            type="date"
                            name="endDate"
                            value={formData.endDate}
                            onChange={handleInputChange}
                            min={formData.startDate}
                            className={`w-full pl-10 pr-4 py-3 rounded-lg border ${errors.endDate ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors`}
                          />
                        </motion.div>
                        <AnimatePresence>
                          {errors.endDate && (
                            <motion.p
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-2 text-sm text-red-600 flex items-center"
                            >
                              <AlertCircle className="w-4 h-4 mr-1" />
                              {errors.endDate}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Target Products
                      </label>
                      <div className="border border-gray-300 rounded-lg p-3 max-h-48 overflow-y-auto">
                        {productOptions.map((product) => (
                          <div key={product.id} className="flex items-center justify-between mb-2 last:mb-0 p-2 hover:bg-gray-50 rounded">
                            <div className="flex items-center">
                              <input
                                type="checkbox"
                                id={`product-${product.id}`}
                                checked={formData.targetProducts.includes(product.id)}
                                onChange={() => handleMultiSelect('targetProducts', product.id)}
                                className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500"
                              />
                              <label htmlFor={`product-${product.id}`} className="ml-2 text-sm text-gray-700">
                                {product.name}
                              </label>
                            </div>
                            <span className="text-sm text-gray-500">{product.price}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Target Categories
                      </label>
                      <div className="border border-gray-300 rounded-lg p-3 max-h-40 overflow-y-auto">
                        {categoryOptions.map((category) => (
                          <div key={category.id} className="flex items-center mb-2 last:mb-0">
                            <input
                              type="checkbox"
                              id={`category-${category.id}`}
                              checked={formData.targetCategories.includes(category.id)}
                              onChange={() => handleMultiSelect('targetCategories', category.id)}
                              className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500"
                            />
                            <label htmlFor={`category-${category.id}`} className="ml-2 text-sm text-gray-700">
                              {category.name}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                    <ImageIcon className="w-5 h-5 mr-2 text-emerald-600" />
                    Media Content
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Ad Image <span className={`${formData.adType !== 'video' ? 'text-red-500' : 'text-gray-700'}`}>
                          {formData.adType !== 'video' ? '*' : ''} {formData.adType === 'video' ? '(Optional)' : ''}
                        </span>
                      </label>
                      <motion.div
                        whileHover={{ scale: 1.01 }}
                        className={`relative border-2 ${adImagePreview ? 'border-green-500' : 'border-dashed border-gray-300'} rounded-xl p-6 text-center cursor-pointer transition-colors hover:border-emerald-400`}
                        onClick={() => document.getElementById('adImage').click()}
                      >
                        <input
                          type="file"
                          id="adImage"
                          name="adImage"
                          onChange={handleInputChange}
                          accept="image/*"
                          className="hidden"
                        />

                        {adImagePreview ? (
                          <div className="relative">
                            <img
                              src={adImagePreview}
                              alt="Ad Preview"
                              className="w-full h-48 object-cover rounded-lg"
                            />
                            <motion.button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRemoveImage('ad');
                              }}
                              className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                            >
                              <X className="w-4 h-4" />
                            </motion.button>
                          </div>
                        ) : (
                          <div>
                            <Upload className="w-12 h-12 mx-auto text-gray-400 mb-3" />
                            <p className="text-gray-600 mb-1">Click to upload ad image</p>
                            <p className="text-sm text-gray-500">PNG, JPG, GIF up to 10MB</p>
                          </div>
                        )}
                      </motion.div>
                      <AnimatePresence>
                        {errors.adImage && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-2 text-sm text-red-600 flex items-center"
                          >
                            <AlertCircle className="w-4 h-4 mr-1" />
                            {errors.adImage}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Banner Image (Optional)
                      </label>
                      <motion.div
                        whileHover={{ scale: 1.01 }}
                        className={`relative border-2 ${adBannerPreview ? 'border-green-500' : 'border-dashed border-gray-300'} rounded-xl p-6 text-center cursor-pointer transition-colors hover:border-emerald-400`}
                        onClick={() => document.getElementById('adBannerImage').click()}
                      >
                        <input
                          type="file"
                          id="adBannerImage"
                          name="adBannerImage"
                          onChange={handleInputChange}
                          accept="image/*"
                          className="hidden"
                        />

                        {adBannerPreview ? (
                          <div className="relative">
                            <img
                              src={adBannerPreview}
                              alt="Banner Preview"
                              className="w-full h-32 object-cover rounded-lg"
                            />
                            <motion.button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRemoveImage('banner');
                              }}
                              className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                            >
                              <X className="w-4 h-4" />
                            </motion.button>
                          </div>
                        ) : (
                          <div>
                            <Upload className="w-12 h-12 mx-auto text-gray-400 mb-3" />
                            <p className="text-gray-600 mb-1">Click to upload banner image</p>
                            <p className="text-sm text-gray-500">PNG, JPG, GIF up to 15MB</p>
                          </div>
                        )}
                      </motion.div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Video URL (Optional)
                      </label>
                      <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover" className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Video className="w-4 h-4 text-gray-400" />
                        </div>
                        <input
                          type="url"
                          name="adVideoUrl"
                          value={formData.adVideoUrl}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                          placeholder="https://example.com/video.mp4"
                        />
                      </motion.div>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                    <Filter className="w-5 h-5 mr-2 text-emerald-600" />
                    Advanced Settings
                  </h2>

                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Device Targeting
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                          <select
                            name="deviceTargeting"
                            value={formData.deviceTargeting}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                          >
                            {deviceOptions.map((device) => (
                              <option key={device.value} value={device.value}>
                                {device.label}
                              </option>
                            ))}
                          </select>
                        </motion.div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          User Targeting
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                          <select
                            name="userTargeting"
                            value={formData.userTargeting}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                          >
                            {userOptions.map((user) => (
                              <option key={user.value} value={user.value}>
                                {user.label}
                              </option>
                            ))}
                          </select>
                        </motion.div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Max Impressions
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover" className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Eye className="w-4 h-4 text-gray-400" />
                          </div>
                          <input
                            type="number"
                            name="maxImpressions"
                            value={formData.maxImpressions}
                            onChange={handleInputChange}
                            min="1"
                            className={`w-full pl-10 pr-4 py-3 rounded-lg border ${errors.maxImpressions ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors`}
                            placeholder="Unlimited"
                          />
                        </motion.div>
                        <AnimatePresence>
                          {errors.maxImpressions && (
                            <motion.p
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-2 text-sm text-red-600 flex items-center"
                            >
                              <AlertCircle className="w-4 h-4 mr-1" />
                              {errors.maxImpressions}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Max Clicks
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover" className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <MousePointer className="w-4 h-4 text-gray-400" />
                          </div>
                          <input
                            type="number"
                            name="maxClicks"
                            value={formData.maxClicks}
                            onChange={handleInputChange}
                            min="1"
                            className={`w-full pl-10 pr-4 py-3 rounded-lg border ${errors.maxClicks ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors`}
                            placeholder="Unlimited"
                          />
                        </motion.div>
                        <AnimatePresence>
                          {errors.maxClicks && (
                            <motion.p
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-2 text-sm text-red-600 flex items-center"
                            >
                              <AlertCircle className="w-4 h-4 mr-1" />
                              {errors.maxClicks}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Display Priority <span className="text-red-500">*</span>
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                          <input
                            type="number"
                            name="displayPriority"
                            value={formData.displayPriority}
                            onChange={handleInputChange}
                            min="1"
                            className={`w-full px-4 py-3 rounded-lg border ${errors.displayPriority ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors`}
                          />
                        </motion.div>
                        <AnimatePresence>
                          {errors.displayPriority && (
                            <motion.p
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-2 text-sm text-red-600 flex items-center"
                            >
                              <AlertCircle className="w-4 h-4 mr-1" />
                              {errors.displayPriority}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Status
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                          <select
                            name="status"
                            value={formData.status}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                          >
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                            <option value="pending">Pending</option>
                          </select>
                        </motion.div>
                      </div>
                    </div>

                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="highlightAd"
                        name="highlightAd"
                        checked={formData.highlightAd}
                        onChange={handleInputChange}
                        className="w-5 h-5 text-emerald-600 rounded focus:ring-emerald-500"
                      />
                      <label htmlFor="highlightAd" className="ml-3 flex items-center text-sm font-medium text-gray-700">
                        <Star className="w-4 h-4 mr-2 text-yellow-500" />
                        Highlight Advertisement
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  type="submit"
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                  disabled={isSubmitting}
                  className={`flex-1 flex items-center justify-center px-6 py-3 rounded-lg font-medium transition-colors ${isSubmitting ? 'bg-emerald-400 cursor-not-allowed' : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700'} text-white`}
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-5 h-5 mr-3 border-2 border-white border-t-transparent rounded-full"
                      />
                      {isEditing ? 'Updating Advertisement...' : 'Creating Ad...'}
                    </>
                  ) : (
                    <>
                      <Save className="w-5 h-5 mr-2" />
                      {isEditing ? 'Update Advertisement' : 'Create Advertisement'}
                    </>
                  )}
                </motion.button>

                <motion.button
                  type="button"
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                  onClick={handleReset}
                  className="flex-1 flex items-center justify-center px-6 py-3 rounded-lg font-medium border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <RotateCcw className="w-5 h-5 mr-2" />
                  Reset Form
                </motion.button>
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Add_Ads;
