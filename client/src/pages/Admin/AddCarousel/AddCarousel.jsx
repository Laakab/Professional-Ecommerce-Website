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
  Calendar,
  MousePointer,
  Monitor,
  Smartphone,
  Eye,
  Star,
  Target,
  Filter,
  Layers,
  ArrowUpDown,
  RotateCcw,
  Save,
  Sliders,
  Palette,
  ExternalLink,
  AlignLeft,
  Hash,
  Globe,
  Smartphone as MobileIcon,
  Laptop
} from 'lucide-react';

const AddCarousel = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [formData, setFormData] = useState({
    carouselTitle: '',
    carouselSubtitle: '',
    slideDescription: '',
    slideImage: null,
    mobileImage: null,
    ctaButtonText: 'Shop Now',
    ctaRedirectUrl: '',
    displayPosition: 'homepage',
    slideOrder: 1,
    backgroundColor: '#ffffff',
    textColor: '#000000',
    startDate: '',
    endDate: '',
    status: 'active',
    openNewTab: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [slideImagePreview, setSlideImagePreview] = useState(null);
  const [mobileImagePreview, setMobileImagePreview] = useState(null);
  const [toastMessage, setToastMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    if (isEditing) {
      fetchCarousel();
    }
  }, [id]);

  const fetchCarousel = async () => {
    try {
      const response = await fetch(`/api/admin/carousels/${id}`);
      if (response.ok) {
        const data = await response.json();
        setFormData({
          carouselTitle: data.title || '',
          carouselSubtitle: data.subtitle || '',
          slideDescription: data.description || '',
          slideImage: null,
          mobileImage: null,
          ctaButtonText: data.ctaButtonText || 'Shop Now',
          ctaRedirectUrl: data.link || '',
          displayPosition: data.displayPosition || 'homepage',
          slideOrder: data.order || 1,
          backgroundColor: data.backgroundColor || '#ffffff',
          textColor: data.textColor || '#000000',
          startDate: data.startDate ? data.startDate.split('T')[0] : '',
          endDate: data.endDate ? data.endDate.split('T')[0] : '',
          status: data.status || 'active',
          openNewTab: data.openNewTab || false
        });
        if (data.image) setSlideImagePreview(data.image);
        if (data.mobileImage) setMobileImagePreview(data.mobileImage);
      } else {
        showToast('error', 'Failed to fetch carousel data');
      }
    } catch (err) {
      console.error('Fetch Carousel Error:', err);
      showToast('error', 'Error loading carousel data');
    }
  };

  const displayPositions = [
    { value: 'homepage', label: 'Homepage' },
    { value: 'category', label: 'Category Page' },
    { value: 'product', label: 'Product Page' },
    { value: 'checkout', label: 'Checkout Page' },
    { value: 'custom', label: 'Custom Position' }
  ];

  const statusOptions = [
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
    { value: 'draft', label: 'Draft' }
  ];

  const showToast = (type, text) => {
    setToastMessage({ type, text });
    setTimeout(() => {
      setToastMessage({ type: '', text: '' });
    }, 3000);
  };

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);
    const nextWeekStr = nextWeek.toISOString().split('T')[0];

    if (!formData.startDate) {
      setFormData(prev => ({ ...prev, startDate: today }));
    }
    if (!formData.endDate) {
      setFormData(prev => ({ ...prev, endDate: nextWeekStr }));
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    if (type === 'file') {
      const file = files[0];
      if (file) {
        if (file.size > 5 * 1024 * 1024) {
          showToast('error', 'File size must be less than 5MB');
          return;
        }

        const previewUrl = URL.createObjectURL(file);
        if (name === 'slideImage') {
          setSlideImagePreview(previewUrl);
          setFormData(prev => ({ ...prev, [name]: file }));
        } else if (name === 'mobileImage') {
          setMobileImagePreview(previewUrl);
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
    if (type === 'slide') {
      if (slideImagePreview) URL.revokeObjectURL(slideImagePreview);
      setSlideImagePreview(null);
      setFormData(prev => ({ ...prev, slideImage: null }));
    } else {
      if (mobileImagePreview) URL.revokeObjectURL(mobileImagePreview);
      setMobileImagePreview(null);
      setFormData(prev => ({ ...prev, mobileImage: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.carouselTitle.trim()) {
      newErrors.carouselTitle = 'Carousel title is required';
    } else if (formData.carouselTitle.length < 3) {
      newErrors.carouselTitle = 'Title must be at least 3 characters';
    }

    if (!formData.slideImage) {
      newErrors.slideImage = 'Slide image is required';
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

    if (formData.slideOrder < 1) {
      newErrors.slideOrder = 'Slide order must be at least 1';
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
        title: formData.carouselTitle,
        subtitle: formData.carouselSubtitle,
        description: formData.slideDescription,
        image: slideImagePreview || "",
        mobileImage: mobileImagePreview || "",
        ctaButtonText: formData.ctaButtonText,
        link: formData.ctaRedirectUrl,
        displayPosition: formData.displayPosition,
        order: parseInt(formData.slideOrder),
        backgroundColor: formData.backgroundColor,
        textColor: formData.textColor,
        startDate: formData.startDate,
        endDate: formData.endDate,
        status: formData.status,
        openNewTab: formData.openNewTab
      };

      const response = await fetch(isEditing ? `/api/admin/carousels/${id}` : '/api/admin/carousels', {
        method: isEditing ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        showToast('success', isEditing ? 'Carousel updated successfully!' : 'Carousel created successfully!');
        if (!isEditing) {
          handleReset();
        } else {
          setTimeout(() => {
            navigate('/admin-dashboard/carousel-table');
          }, 1500);
        }
      } else {
        showToast('error', data.message || `Failed to ${isEditing ? 'update' : 'create'} carousel`);
      }
    } catch (error) {
      console.error('Add Carousel Error:', error);
      showToast('error', error.message || 'Failed to create carousel. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    if (slideImagePreview) URL.revokeObjectURL(slideImagePreview);
    if (mobileImagePreview) URL.revokeObjectURL(mobileImagePreview);

    const today = new Date().toISOString().split('T')[0];
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);
    const nextWeekStr = nextWeek.toISOString().split('T')[0];

    setFormData({
      carouselTitle: '',
      carouselSubtitle: '',
      slideDescription: '',
      slideImage: null,
      mobileImage: null,
      ctaButtonText: 'Shop Now',
      ctaRedirectUrl: '',
      displayPosition: 'homepage',
      slideOrder: 1,
      backgroundColor: '#ffffff',
      textColor: '#000000',
      startDate: today,
      endDate: nextWeekStr,
      status: 'active',
      openNewTab: false
    });

    setSlideImagePreview(null);
    setMobileImagePreview(null);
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

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-6 sm:mb-8"
        >
          <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl mb-3 sm:mb-4">
            <Sliders className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1 sm:mb-2">{isEditing ? 'Edit Carousel' : 'Create New Carousel'}</h1>
          <p className="text-gray-600 text-sm sm:text-base">{isEditing ? 'Update the carousel slide details' : 'Add promotional slides to showcase products and offers'}</p>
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
                    <Type className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-indigo-600 flex-shrink-0" />
                    Carousel Details
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Carousel Title <span className="text-red-500">*</span>
                      </label>
                      <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                        <input
                          type="text"
                          name="carouselTitle"
                          value={formData.carouselTitle}
                          onChange={handleInputChange}
                          className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border text-sm sm:text-base ${errors.carouselTitle ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors`}
                          placeholder="Enter carousel title"
                        />
                      </motion.div>
                      <AnimatePresence>
                        {errors.carouselTitle && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-2 text-sm text-red-600 flex items-center"
                          >
                            <AlertCircle className="w-4 h-4 mr-1 flex-shrink-0" />
                            {errors.carouselTitle}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Carousel Subtitle
                      </label>
                      <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                        <input
                          type="text"
                          name="carouselSubtitle"
                          value={formData.carouselSubtitle}
                          onChange={handleInputChange}
                          className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-gray-300 text-sm sm:text-base focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                          placeholder="Enter subtitle (optional)"
                        />
                      </motion.div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Slide Description
                      </label>
                      <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                        <textarea
                          name="slideDescription"
                          value={formData.slideDescription}
                          onChange={handleInputChange}
                          rows="3"
                          className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-gray-300 text-sm sm:text-base focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors resize-none"
                          placeholder="Describe your carousel slide..."
                        />
                      </motion.div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Display Position
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                          <select
                            name="displayPosition"
                            value={formData.displayPosition}
                            onChange={handleInputChange}
                            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-gray-300 text-sm sm:text-base focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                          >
                            {displayPositions.map((pos) => (
                              <option key={pos.value} value={pos.value}>
                                {pos.label}
                              </option>
                            ))}
                          </select>
                        </motion.div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Slide Order <span className="text-red-500">*</span>
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover" className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Hash className="w-4 h-4 text-gray-400" />
                          </div>
                          <input
                            type="number"
                            name="slideOrder"
                            value={formData.slideOrder}
                            onChange={handleInputChange}
                            min="1"
                            className={`w-full pl-10 pr-3 sm:pr-4 py-2.5 sm:py-3 rounded-lg border text-sm sm:text-base ${errors.slideOrder ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors`}
                          />
                        </motion.div>
                        <AnimatePresence>
                          {errors.slideOrder && (
                            <motion.p
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-2 text-sm text-red-600 flex items-center"
                            >
                              <AlertCircle className="w-4 h-4 mr-1 flex-shrink-0" />
                              {errors.slideOrder}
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
                            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-gray-300 text-sm sm:text-base focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                            placeholder="e.g., Shop Now"
                          />
                        </motion.div>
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
                            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-gray-300 text-sm sm:text-base focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                          >
                            {statusOptions.map((status) => (
                              <option key={status.value} value={status.value}>
                                {status.label}
                              </option>
                            ))}
                          </select>
                        </motion.div>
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
                            className={`w-full pl-10 pr-3 sm:pr-4 py-2.5 sm:py-3 rounded-lg border text-sm sm:text-base ${errors.startDate ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors`}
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
                            className={`w-full pl-10 pr-3 sm:pr-4 py-2.5 sm:py-3 rounded-lg border text-sm sm:text-base ${errors.endDate ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors`}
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
                    <Globe className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-indigo-600 flex-shrink-0" />
                    Link Settings
                  </h2>

                  <div className="space-y-4">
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
                          className={`w-full pl-10 pr-3 sm:pr-4 py-2.5 sm:py-3 rounded-lg border text-sm sm:text-base ${errors.ctaRedirectUrl ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors`}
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

                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="openNewTab"
                        name="openNewTab"
                        checked={formData.openNewTab}
                        onChange={handleInputChange}
                        className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500"
                      />
                      <label htmlFor="openNewTab" className="ml-3 flex items-center text-sm font-medium text-gray-700">
                        <ExternalLink className="w-4 h-4 mr-2 text-gray-600" />
                        Open Link in New Tab
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center">
                    <ImageIcon className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-indigo-600 flex-shrink-0" />
                    Media Uploads
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Slide Image <span className="text-red-500">*</span>
                      </label>
                      <motion.div
                        whileHover={{ scale: 1.01 }}
                        className={`relative border-2 ${slideImagePreview ? 'border-green-500' : 'border-dashed border-gray-300'} rounded-xl p-4 sm:p-6 text-center cursor-pointer transition-colors hover:border-indigo-400`}
                        onClick={() => document.getElementById('slideImage').click()}
                      >
                        <input
                          type="file"
                          id="slideImage"
                          name="slideImage"
                          onChange={handleInputChange}
                          accept="image/*"
                          className="hidden"
                        />

                        {slideImagePreview ? (
                          <div className="relative">
                            <img
                              src={slideImagePreview}
                              alt="Slide Preview"
                              className="w-full h-40 sm:h-48 object-cover rounded-lg"
                            />
                            <motion.button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRemoveImage('slide');
                              }}
                              className="absolute top-2 right-2 bg-red-500 text-white p-1.5 sm:p-2 rounded-full hover:bg-red-600 transition-colors"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                            >
                              <X className="w-3 h-3 sm:w-4 sm:h-4" />
                            </motion.button>
                          </div>
                        ) : (
                          <div>
                            <Upload className="w-10 h-10 sm:w-12 sm:h-12 mx-auto text-gray-400 mb-2 sm:mb-3" />
                            <p className="text-gray-600 mb-1 text-sm sm:text-base">Click to upload slide image</p>
                            <p className="text-xs sm:text-sm text-gray-500">PNG, JPG, WEBP up to 5MB</p>
                          </div>
                        )}
                      </motion.div>
                      <AnimatePresence>
                        {errors.slideImage && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-2 text-sm text-red-600 flex items-center"
                          >
                            <AlertCircle className="w-4 h-4 mr-1 flex-shrink-0" />
                            {errors.slideImage}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Mobile Image (Optional)
                      </label>
                      <motion.div
                        whileHover={{ scale: 1.01 }}
                        className={`relative border-2 ${mobileImagePreview ? 'border-green-500' : 'border-dashed border-gray-300'} rounded-xl p-4 sm:p-6 text-center cursor-pointer transition-colors hover:border-indigo-400`}
                        onClick={() => document.getElementById('mobileImage').click()}
                      >
                        <input
                          type="file"
                          id="mobileImage"
                          name="mobileImage"
                          onChange={handleInputChange}
                          accept="image/*"
                          className="hidden"
                        />

                        {mobileImagePreview ? (
                          <div className="relative">
                            <img
                              src={mobileImagePreview}
                              alt="Mobile Preview"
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
                            <div className="absolute top-2 left-2 bg-indigo-500 text-white px-2 py-1 rounded-full text-xs">
                              <MobileIcon className="w-3 h-3 inline mr-1" />
                              Mobile
                            </div>
                          </div>
                        ) : (
                          <div>
                            <Smartphone className="w-10 h-10 sm:w-12 sm:h-12 mx-auto text-gray-400 mb-2 sm:mb-3" />
                            <p className="text-gray-600 mb-1 text-sm sm:text-base">Click to upload mobile image</p>
                            <p className="text-xs sm:text-sm text-gray-500">Optimized for mobile screens</p>
                          </div>
                        )}
                      </motion.div>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center">
                    <Palette className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-indigo-600 flex-shrink-0" />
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
                      <h3 className="text-sm font-medium text-gray-700 mb-2">Color Preview</h3>
                      <div
                        className="h-20 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: formData.backgroundColor }}
                      >
                        <p
                          className="text-lg font-semibold px-4 py-2 rounded"
                          style={{ color: formData.textColor }}
                        >
                          Sample Text
                        </p>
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
                    : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700'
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
                      {isEditing ? 'Update Carousel' : 'Create Carousel'}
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

export default AddCarousel;
