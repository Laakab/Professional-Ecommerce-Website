import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Upload,
  X,
  Check,
  AlertCircle,
  Type,
  Image as ImageIcon,
  Calendar,
  MousePointer,
  Monitor,
  Smartphone,
  Eye,
  Star,
  Target,
  Filter,
  Globe,
  ExternalLink,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Hash,
  Palette,
  RotateCcw,
  Save,
  Flag,
  Zap,
  Tag,
  Gift,
  Languages,
  Bell,
  Layout
} from 'lucide-react';

const AddBanner = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [formData, setFormData] = useState({
    bannerTitle: '',
    bannerSubtitle: '',
    bannerDescription: '',
    bannerImage: null,
    mobileBannerImage: null,
    bannerType: 'hero',
    displayPage: 'homepage',
    ctaButtonText: 'Shop Now',
    ctaRedirectUrl: '',
    textAlignment: 'center',
    backgroundColor: '#ffffff',
    textColor: '#000000',
    startDate: '',
    endDate: '',
    displayOrder: 1,
    status: 'active',
    openNewTab: false,
    deviceVisibility: 'all',
    language: 'en',
    highlightBanner: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bannerImagePreview, setBannerImagePreview] = useState(null);
  const [mobileBannerPreview, setMobileBannerPreview] = useState(null);
  const [toastMessage, setToastMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    if (isEditing) {
      fetchBanner();
    }
  }, [id]);

  const fetchBanner = async () => {
    try {
      const response = await fetch(`/api/admin/banners/${id}`);
      if (response.ok) {
        const data = await response.json();
        setFormData({
          bannerTitle: data.title || '',
          bannerSubtitle: data.subtitle || '',
          bannerDescription: data.description || '',
          bannerImage: null,
          mobileBannerImage: null,
          bannerType: data.type || 'hero',
          displayPage: data.displayPage || 'homepage',
          ctaButtonText: data.ctaButtonText || 'Shop Now',
          ctaRedirectUrl: data.link || '',
          textAlignment: data.textAlignment || 'center',
          backgroundColor: data.backgroundColor || '#ffffff',
          textColor: data.textColor || '#000000',
          startDate: data.startDate ? data.startDate.split('T')[0] : '',
          endDate: data.endDate ? data.endDate.split('T')[0] : '',
          displayOrder: data.displayOrder || 1,
          status: data.status || 'active',
          openNewTab: data.openNewTab || false,
          deviceVisibility: data.deviceVisibility || 'all',
          language: data.language || 'en',
          highlightBanner: data.highlightBanner || false
        });
        if (data.image) setBannerImagePreview(data.image);
        if (data.mobileImage) setMobileBannerPreview(data.mobileImage);
      } else {
        showToast('error', 'Failed to fetch banner data');
      }
    } catch (err) {
      console.error('Fetch Banner Error:', err);
      showToast('error', 'Error loading banner data');
    }
  };

  const bannerTypes = [
    { value: 'hero', label: 'Hero Banner', icon: Zap },
    { value: 'promo', label: 'Promotional', icon: Tag },
    { value: 'category', label: 'Category', icon: Layout },
    { value: 'offer', label: 'Special Offer', icon: Gift }
  ];

  const displayPages = [
    { value: 'homepage', label: 'Homepage' },
    { value: 'category', label: 'Category Page' },
    { value: 'product', label: 'Product Page' },
    { value: 'checkout', label: 'Checkout Page' },
    { value: 'cart', label: 'Cart Page' },
    { value: 'search', label: 'Search Results' }
  ];

  const textAlignments = [
    { value: 'left', label: 'Left', icon: AlignLeft },
    { value: 'center', label: 'Center', icon: AlignCenter },
    { value: 'right', label: 'Right', icon: AlignRight }
  ];

  const deviceOptions = [
    { value: 'all', label: 'All Devices' },
    { value: 'mobile', label: 'Mobile Only' },
    { value: 'desktop', label: 'Desktop Only' },
    { value: 'tablet', label: 'Tablet Only' }
  ];

  const languageOptions = [
    { value: 'en', label: 'English' },
    { value: 'es', label: 'Spanish' },
    { value: 'fr', label: 'French' },
    { value: 'de', label: 'German' },
    { value: 'ar', label: 'Arabic' },
    { value: 'zh', label: 'Chinese' }
  ];

  const showToast = (type, text) => {
    setToastMessage({ type, text });
    setTimeout(() => {
      setToastMessage({ type: '', text: '' });
    }, 3000);
  };

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const nextMonth = new Date();
    nextMonth.setDate(nextMonth.getDate() + 30);
    const nextMonthStr = nextMonth.toISOString().split('T')[0];

    if (!formData.startDate) {
      setFormData(prev => ({ ...prev, startDate: today }));
    }
    if (!formData.endDate) {
      setFormData(prev => ({ ...prev, endDate: nextMonthStr }));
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
        if (name === 'bannerImage') {
          setBannerImagePreview(previewUrl);
          setFormData(prev => ({ ...prev, [name]: file }));
        } else if (name === 'mobileBannerImage') {
          setMobileBannerPreview(previewUrl);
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

  const handleRemoveImage = (type) => {
    if (type === 'desktop') {
      if (bannerImagePreview) URL.revokeObjectURL(bannerImagePreview);
      setBannerImagePreview(null);
      setFormData(prev => ({ ...prev, bannerImage: null }));
    } else {
      if (mobileBannerPreview) URL.revokeObjectURL(mobileBannerPreview);
      setMobileBannerPreview(null);
      setFormData(prev => ({ ...prev, mobileBannerImage: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.bannerTitle.trim()) {
      newErrors.bannerTitle = 'Banner title is required';
    } else if (formData.bannerTitle.length < 3) {
      newErrors.bannerTitle = 'Title must be at least 3 characters';
    }

    if (!formData.bannerImage) {
      newErrors.bannerImage = 'Banner image is required';
    }

    if (!formData.ctaRedirectUrl.trim()) {
      newErrors.ctaRedirectUrl = 'Redirect URL is required';
    } else if (!formData.ctaRedirectUrl.startsWith('http')) {
      newErrors.ctaRedirectUrl = 'Please enter a valid URL starting with http:// or https://';
    }

    if (!formData.startDate) {
      newErrors.startDate = 'Start date is required';
    }

    if (!formData.endDate) {
      newErrors.endDate = 'End date is required';
    } else if (new Date(formData.endDate) < new Date(formData.startDate)) {
      newErrors.endDate = 'End date must be after start date';
    }

    if (formData.displayOrder < 1) {
      newErrors.displayOrder = 'Display order must be at least 1';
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
      const payload = {
        title: formData.bannerTitle,
        subtitle: formData.bannerSubtitle,
        description: formData.bannerDescription,
        image: bannerImagePreview || "",
        mobileImage: mobileBannerPreview || "",
        type: formData.bannerType,
        displayPage: formData.displayPage,
        link: formData.ctaRedirectUrl,
        ctaButtonText: formData.ctaButtonText,
        textAlignment: formData.textAlignment,
        backgroundColor: formData.backgroundColor,
        textColor: formData.textColor,
        startDate: formData.startDate,
        endDate: formData.endDate,
        displayOrder: parseInt(formData.displayOrder),
        status: formData.status,
        openNewTab: formData.openNewTab,
        deviceVisibility: formData.deviceVisibility,
        language: formData.language,
        highlightBanner: formData.highlightBanner
      };

      const response = await fetch(isEditing ? `/api/admin/banners/${id}` : '/api/admin/banners', {
        method: isEditing ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        showToast('success', isEditing ? 'Banner updated successfully!' : 'Banner created successfully!');
        if (!isEditing) {
          handleReset();
        } else {
          setTimeout(() => {
            navigate('/admin-dashboard/banner-table');
          }, 1500);
        }
      } else {
        showToast('error', data.message || `Failed to ${isEditing ? 'update' : 'create'} banner`);
      }
    } catch (error) {
      console.error('Add Banner Error:', error);
      showToast('error', error.message || 'Failed to create banner. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    if (bannerImagePreview) URL.revokeObjectURL(bannerImagePreview);
    if (mobileBannerPreview) URL.revokeObjectURL(mobileBannerPreview);

    const today = new Date().toISOString().split('T')[0];
    const nextMonth = new Date();
    nextMonth.setDate(nextMonth.getDate() + 30);
    const nextMonthStr = nextMonth.toISOString().split('T')[0];

    setFormData({
      bannerTitle: '',
      bannerSubtitle: '',
      bannerDescription: '',
      bannerImage: null,
      mobileBannerImage: null,
      bannerType: 'hero',
      displayPage: 'homepage',
      ctaButtonText: 'Shop Now',
      ctaRedirectUrl: '',
      textAlignment: 'center',
      backgroundColor: '#ffffff',
      textColor: '#000000',
      startDate: today,
      endDate: nextMonthStr,
      displayOrder: 1,
      status: 'active',
      openNewTab: false,
      deviceVisibility: 'all',
      language: 'en',
      highlightBanner: false
    });

    setBannerImagePreview(null);
    setMobileBannerPreview(null);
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

  const isFormValid = () => {
    return Object.keys(validateForm()).length === 0;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-4 sm:py-6 md:py-8 px-3 sm:px-4 lg:px-6 xl:px-8 2xl:px-10">
      <AnimatePresence>
        {toastMessage.text && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className={`fixed top-4 right-4 z-50 px-4 sm:px-6 py-3 rounded-lg shadow-lg max-w-sm sm:max-w-md ${toastMessage.type === 'success' ? 'bg-green-500 text-white' :
              toastMessage.type === 'error' ? 'bg-red-500 text-white' :
                'bg-blue-500 text-white'
              }`}
          >
            <div className="flex items-center">
              {toastMessage.type === 'success' && <Check className="w-5 h-5 mr-2 flex-shrink-0" />}
              {toastMessage.type === 'error' && <AlertCircle className="w-5 h-5 mr-2 flex-shrink-0" />}
              <span className="font-medium text-sm sm:text-base">{toastMessage.text}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-6 sm:mb-8"
        >
          <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl mb-3 sm:mb-4">
            <Layout className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1 sm:mb-2">{isEditing ? 'Edit Banner' : 'Create New Banner'}</h1>
          <p className="text-gray-600 text-sm sm:text-base">{isEditing ? 'Update the promotional banner details' : 'Add promotional banners to showcase products and offers'}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl overflow-hidden"
        >
          <form onSubmit={handleSubmit} className="p-4 sm:p-6 md:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center">
                    <Type className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-blue-600 flex-shrink-0" />
                    Banner Details
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Banner Title <span className="text-red-500">*</span>
                      </label>
                      <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                        <input
                          type="text"
                          name="bannerTitle"
                          value={formData.bannerTitle}
                          onChange={handleInputChange}
                          className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border text-sm sm:text-base ${errors.bannerTitle ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors`}
                          placeholder="Enter banner title"
                        />
                      </motion.div>
                      <AnimatePresence>
                        {errors.bannerTitle && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-2 text-sm text-red-600 flex items-center"
                          >
                            <AlertCircle className="w-4 h-4 mr-1 flex-shrink-0" />
                            {errors.bannerTitle}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Banner Subtitle
                      </label>
                      <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                        <input
                          type="text"
                          name="bannerSubtitle"
                          value={formData.bannerSubtitle}
                          onChange={handleInputChange}
                          className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-gray-300 text-sm sm:text-base focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          placeholder="Enter subtitle (optional)"
                        />
                      </motion.div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Banner Description
                      </label>
                      <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                        <textarea
                          name="bannerDescription"
                          value={formData.bannerDescription}
                          onChange={handleInputChange}
                          rows="3"
                          className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-gray-300 text-sm sm:text-base focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
                          placeholder="Describe your banner..."
                        />
                      </motion.div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Banner Type
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                          <select
                            name="bannerType"
                            value={formData.bannerType}
                            onChange={handleInputChange}
                            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-gray-300 text-sm sm:text-base focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          >
                            {bannerTypes.map((type) => (
                              <option key={type.value} value={type.value}>
                                {type.label}
                              </option>
                            ))}
                          </select>
                        </motion.div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Display Page
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                          <select
                            name="displayPage"
                            value={formData.displayPage}
                            onChange={handleInputChange}
                            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-gray-300 text-sm sm:text-base focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          >
                            {displayPages.map((page) => (
                              <option key={page.value} value={page.value}>
                                {page.label}
                              </option>
                            ))}
                          </select>
                        </motion.div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Text Alignment
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                          <select
                            name="textAlignment"
                            value={formData.textAlignment}
                            onChange={handleInputChange}
                            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-gray-300 text-sm sm:text-base focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          >
                            {textAlignments.map((align) => (
                              <option key={align.value} value={align.value}>
                                {align.label}
                              </option>
                            ))}
                          </select>
                        </motion.div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Display Order <span className="text-red-500">*</span>
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover" className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Hash className="w-4 h-4 text-gray-400" />
                          </div>
                          <input
                            type="number"
                            name="displayOrder"
                            value={formData.displayOrder}
                            onChange={handleInputChange}
                            min="1"
                            className={`w-full pl-10 pr-3 sm:pr-4 py-2.5 sm:py-3 rounded-lg border text-sm sm:text-base ${errors.displayOrder ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors`}
                          />
                        </motion.div>
                        <AnimatePresence>
                          {errors.displayOrder && (
                            <motion.p
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-2 text-sm text-red-600 flex items-center"
                            >
                              <AlertCircle className="w-4 h-4 mr-1 flex-shrink-0" />
                              {errors.displayOrder}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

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
                            className={`w-full pl-10 pr-3 sm:pr-4 py-2.5 sm:py-3 rounded-lg border text-sm sm:text-base ${errors.startDate ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors`}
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
                              <AlertCircle className="w-4 h-4 mr-1 flex-shrink-0" />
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
                            className={`w-full pl-10 pr-3 sm:pr-4 py-2.5 sm:py-3 rounded-lg border text-sm sm:text-base ${errors.endDate ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors`}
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
                              <AlertCircle className="w-4 h-4 mr-1 flex-shrink-0" />
                              {errors.endDate}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center">
                    <Globe className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-blue-600 flex-shrink-0" />
                    Link & Settings
                  </h2>

                  <div className="space-y-4">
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
                            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-gray-300 text-sm sm:text-base focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            placeholder="e.g., Shop Now"
                          />
                        </motion.div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Language
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                          <select
                            name="language"
                            value={formData.language}
                            onChange={handleInputChange}
                            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-gray-300 text-sm sm:text-base focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          >
                            {languageOptions.map((lang) => (
                              <option key={lang.value} value={lang.value}>
                                {lang.label}
                              </option>
                            ))}
                          </select>
                        </motion.div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Redirect URL <span className="text-red-500">*</span>
                      </label>
                      <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover" className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <ExternalLink className="w-4 h-4 text-gray-400" />
                        </div>
                        <input
                          type="url"
                          name="ctaRedirectUrl"
                          value={formData.ctaRedirectUrl}
                          onChange={handleInputChange}
                          className={`w-full pl-10 pr-3 sm:pr-4 py-2.5 sm:py-3 rounded-lg border text-sm sm:text-base ${errors.ctaRedirectUrl ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors`}
                          placeholder="https://example.com/promo"
                        />
                      </motion.div>
                      <AnimatePresence>
                        {errors.ctaRedirectUrl && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-2 text-sm text-red-600 flex items-center"
                          >
                            <AlertCircle className="w-4 h-4 mr-1 flex-shrink-0" />
                            {errors.ctaRedirectUrl}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Status
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                          <select
                            name="status"
                            value={formData.status}
                            onChange={handleInputChange}
                            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-gray-300 text-sm sm:text-base focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          >
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                            <option value="draft">Draft</option>
                          </select>
                        </motion.div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Device Visibility
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                          <select
                            name="deviceVisibility"
                            value={formData.deviceVisibility}
                            onChange={handleInputChange}
                            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-gray-300 text-sm sm:text-base focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          >
                            {deviceOptions.map((device) => (
                              <option key={device.value} value={device.value}>
                                {device.label}
                              </option>
                            ))}
                          </select>
                        </motion.div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          id="openNewTab"
                          name="openNewTab"
                          checked={formData.openNewTab}
                          onChange={handleInputChange}
                          className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                        />
                        <label htmlFor="openNewTab" className="ml-3 flex items-center text-sm font-medium text-gray-700">
                          <ExternalLink className="w-4 h-4 mr-2 text-gray-600" />
                          Open in New Tab
                        </label>
                      </div>

                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          id="highlightBanner"
                          name="highlightBanner"
                          checked={formData.highlightBanner}
                          onChange={handleInputChange}
                          className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                        />
                        <label htmlFor="highlightBanner" className="ml-3 flex items-center text-sm font-medium text-gray-700">
                          <Star className="w-4 h-4 mr-2 text-yellow-500" />
                          Highlight Banner
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center">
                    <ImageIcon className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-blue-600 flex-shrink-0" />
                    Banner Images
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Desktop Banner Image <span className="text-red-500">*</span>
                      </label>
                      <motion.div
                        whileHover={{ scale: 1.01 }}
                        className={`relative border-2 ${bannerImagePreview ? 'border-green-500' : 'border-dashed border-gray-300'} rounded-xl p-4 sm:p-6 text-center cursor-pointer transition-colors hover:border-blue-400`}
                        onClick={() => document.getElementById('bannerImage').click()}
                      >
                        <input
                          type="file"
                          id="bannerImage"
                          name="bannerImage"
                          onChange={handleInputChange}
                          accept="image/*"
                          className="hidden"
                        />

                        {bannerImagePreview ? (
                          <div className="relative">
                            <img
                              src={bannerImagePreview}
                              alt="Banner Preview"
                              className="w-full h-40 sm:h-48 object-cover rounded-lg"
                            />
                            <motion.button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRemoveImage('desktop');
                              }}
                              className="absolute top-2 right-2 bg-red-500 text-white p-1.5 sm:p-2 rounded-full hover:bg-red-600 transition-colors"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                            >
                              <X className="w-3 h-3 sm:w-4 sm:h-4" />
                            </motion.button>
                            <div className="absolute top-2 left-2 bg-blue-500 text-white px-2 py-1 rounded-full text-xs">
                              <Monitor className="w-3 h-3 inline mr-1" />
                              Desktop
                            </div>
                          </div>
                        ) : (
                          <div>
                            <Upload className="w-10 h-10 sm:w-12 sm:h-12 mx-auto text-gray-400 mb-2 sm:mb-3" />
                            <p className="text-gray-600 mb-1 text-sm sm:text-base">Click to upload banner image</p>
                            <p className="text-xs sm:text-sm text-gray-500">PNG, JPG, WEBP up to 10MB</p>
                          </div>
                        )}
                      </motion.div>
                      <AnimatePresence>
                        {errors.bannerImage && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-2 text-sm text-red-600 flex items-center"
                          >
                            <AlertCircle className="w-4 h-4 mr-1 flex-shrink-0" />
                            {errors.bannerImage}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Mobile Banner Image (Optional)
                      </label>
                      <motion.div
                        whileHover={{ scale: 1.01 }}
                        className={`relative border-2 ${mobileBannerPreview ? 'border-green-500' : 'border-dashed border-gray-300'} rounded-xl p-4 sm:p-6 text-center cursor-pointer transition-colors hover:border-blue-400`}
                        onClick={() => document.getElementById('mobileBannerImage').click()}
                      >
                        <input
                          type="file"
                          id="mobileBannerImage"
                          name="mobileBannerImage"
                          onChange={handleInputChange}
                          accept="image/*"
                          className="hidden"
                        />

                        {mobileBannerPreview ? (
                          <div className="relative">
                            <img
                              src={mobileBannerPreview}
                              alt="Mobile Banner Preview"
                              className="w-full h-32 sm:h-40 object-cover rounded-lg"
                            />
                            <motion.button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRemoveImage('mobile');
                              }}
                              className="absolute top-2 right-2 bg-red-500 text-white p-1.5 sm:p-2 rounded-full hover:bg-red-600 transition-colors"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                            >
                              <X className="w-3 h-3 sm:w-4 sm:h-4" />
                            </motion.button>
                            <div className="absolute top-2 left-2 bg-blue-500 text-white px-2 py-1 rounded-full text-xs">
                              <Smartphone className="w-3 h-3 inline mr-1" />
                              Mobile
                            </div>
                          </div>
                        ) : (
                          <div>
                            <Smartphone className="w-10 h-10 sm:w-12 sm:h-12 mx-auto text-gray-400 mb-2 sm:mb-3" />
                            <p className="text-gray-600 mb-1 text-sm sm:text-base">Click to upload mobile banner</p>
                            <p className="text-xs sm:text-sm text-gray-500">Optimized for mobile screens</p>
                          </div>
                        )}
                      </motion.div>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center">
                    <Palette className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-blue-600 flex-shrink-0" />
                    Color Settings
                  </h2>

                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Background Color
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover" className="flex items-center">
                          <input
                            type="color"
                            name="backgroundColor"
                            value={formData.backgroundColor}
                            onChange={handleInputChange}
                            className="w-10 h-10 cursor-pointer rounded-lg border border-gray-300"
                          />
                          <input
                            type="text"
                            value={formData.backgroundColor}
                            readOnly
                            className="ml-3 flex-1 px-3 py-2 rounded-lg border border-gray-300 bg-gray-50 text-sm"
                          />
                        </motion.div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Text Color
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover" className="flex items-center">
                          <input
                            type="color"
                            name="textColor"
                            value={formData.textColor}
                            onChange={handleInputChange}
                            className="w-10 h-10 cursor-pointer rounded-lg border border-gray-300"
                          />
                          <input
                            type="text"
                            value={formData.textColor}
                            readOnly
                            className="ml-3 flex-1 px-3 py-2 rounded-lg border border-gray-300 bg-gray-50 text-sm"
                          />
                        </motion.div>
                      </div>
                    </div>

                    <div className="p-4 rounded-lg border border-gray-200 bg-gray-50">
                      <h3 className="text-sm font-medium text-gray-700 mb-2">Banner Preview</h3>
                      <div
                        className="h-32 rounded-lg flex items-center p-4 relative overflow-hidden"
                        style={{
                          backgroundColor: formData.backgroundColor,
                          justifyContent: formData.textAlignment === 'left' ? 'flex-start' :
                            formData.textAlignment === 'right' ? 'flex-end' : 'center',
                          textAlign: formData.textAlignment
                        }}
                      >
                        <div className="max-w-md">
                          <h3
                            className="text-lg font-bold mb-1"
                            style={{ color: formData.textColor }}
                          >
                            {formData.bannerTitle || 'Banner Title'}
                          </h3>
                          {formData.bannerSubtitle && (
                            <p
                              className="text-sm mb-2"
                              style={{ color: formData.textColor }}
                            >
                              {formData.bannerSubtitle}
                            </p>
                          )}
                          {formData.ctaButtonText && (
                            <button
                              className="px-4 py-2 text-sm font-medium rounded-lg mt-2"
                              style={{
                                backgroundColor: formData.textColor,
                                color: formData.backgroundColor
                              }}
                            >
                              {formData.ctaButtonText}
                            </button>
                          )}
                        </div>
                      </div>
                      <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
                        <span>Alignment: {formData.textAlignment}</span>
                        <span>Type: {bannerTypes.find(t => t.value === formData.bannerType)?.label}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <motion.button
                  type="submit"
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                  disabled={isSubmitting || !isFormValid()}
                  className={`flex-1 flex items-center justify-center px-4 sm:px-6 py-3 rounded-lg font-medium transition-colors text-sm sm:text-base ${isSubmitting || !isFormValid()
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700'
                    } text-white`}
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-5 h-5 mr-3 border-2 border-white border-t-transparent rounded-full"
                      />
                      {isEditing ? 'Updating...' : 'Creating...'}
                    </>
                  ) : (
                    <>
                      <Save className="w-5 h-5 mr-2" />
                      {isEditing ? 'Update Banner' : 'Create Banner'}
                    </>
                  )}
                </motion.button>

                <motion.button
                  type="button"
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                  onClick={handleReset}
                  className="flex-1 flex items-center justify-center px-4 sm:px-6 py-3 rounded-lg font-medium border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors text-sm sm:text-base"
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

export default AddBanner;
