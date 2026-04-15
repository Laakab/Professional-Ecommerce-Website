import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Upload,
  X,
  Check,
  AlertCircle,
  Percent,
  Tag,
  Type,
  FileText,
  Calendar,
  Package,
  Layers,
  DollarSign,
  Filter,
  Image as ImageIcon,
  Megaphone,
  Hash,
  Users,
  Star,
  Eye,
  EyeOff,
  ArrowUpDown,
  RotateCcw,
  Save,
  Gift
} from 'lucide-react';

const AddOffer = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [formData, setFormData] = useState({
    offerName: '',
    offerDescription: '',
    offerType: '',
    offerValue: '',
    startDate: '',
    endDate: '',
    applicableProducts: [],
    applicableCategories: [],
    minimumPurchase: '',
    maximumDiscount: '',
    offerImage: null,
    bannerImage: null,
    status: 'active',
    displayOrder: 1,
    couponCode: '',
    maxUsageLimit: '',
    userRestrictions: [],
    highlightHomepage: false,
    seoTitle: '',
    seoDescription: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [offerImagePreview, setOfferImagePreview] = useState(null);
  const [bannerImagePreview, setBannerImagePreview] = useState(null);
  const [toastMessage, setToastMessage] = useState({ type: '', text: '' });
  const [userRestrictionInput, setUserRestrictionInput] = useState('');

  useEffect(() => {
    if (isEditing) {
      fetchOffer();
    }
  }, [id]);

  const fetchOffer = async () => {
    try {
      const response = await fetch(`/api/admin/offers/${id}`);
      if (response.ok) {
        const data = await response.json();
        setFormData({
          offerName: data.title || '',
          offerDescription: data.description || '',
          offerType: data.type || '',
          offerValue: data.discountPercentage || '',
          startDate: data.startDate ? data.startDate.split('T')[0] : '',
          endDate: data.endDate ? data.endDate.split('T')[0] : '',
          applicableProducts: data.applicableProducts || [],
          applicableCategories: data.applicableCategories || [],
          minimumPurchase: data.minimumPurchase || '',
          maximumDiscount: data.maximumDiscount || '',
          offerImage: null,
          bannerImage: null,
          status: data.status || 'active',
          displayOrder: data.displayOrder || 1,
          couponCode: data.couponCode || '',
          maxUsageLimit: data.maxUsageLimit || '',
          userRestrictions: data.userRestrictions || [],
          highlightHomepage: data.highlightHomepage || false,
          seoTitle: data.seoTitle || '',
          seoDescription: data.seoDescription || ''
        });
        if (data.image) setOfferImagePreview(data.image);
        if (data.banner) setBannerImagePreview(data.banner);
      } else {
        showToast('error', 'Failed to fetch offer data');
      }
    } catch (err) {
      console.error('Fetch Offer Error:', err);
      showToast('error', 'Error loading offer data');
    }
  };

  const offerTypes = [
    { value: '', label: 'Select Offer Type' },
    { value: 'percentage', label: 'Percentage Discount', icon: Percent },
    { value: 'fixed', label: 'Fixed Amount Discount', icon: DollarSign },
    { value: 'bogo', label: 'Buy One Get One', icon: Gift },
    { value: 'flash', label: 'Flash Sale', icon: Megaphone },
    { value: 'free_shipping', label: 'Free Shipping', icon: Package }
  ];

  const productOptions = [
    { id: 1, name: 'iPhone 15 Pro', category: 'Electronics' },
    { id: 2, name: 'MacBook Air M2', category: 'Electronics' },
    { id: 3, name: 'Samsung Galaxy S24', category: 'Electronics' },
    { id: 4, name: 'Nike Air Max', category: 'Fashion' },
    { id: 5, name: 'Adidas Ultraboost', category: 'Fashion' },
    { id: 6, name: 'Kitchen Mixer', category: 'Home' },
    { id: 7, name: 'Smart TV 55"', category: 'Electronics' },
    { id: 8, name: 'Wireless Earbuds', category: 'Electronics' }
  ];

  const categoryOptions = [
    { id: 1, name: 'Electronics' },
    { id: 2, name: 'Fashion' },
    { id: 3, name: 'Home & Garden' },
    { id: 4, name: 'Sports & Outdoors' },
    { id: 5, name: 'Beauty & Health' },
    { id: 6, name: 'Books & Media' }
  ];

  const userRestrictionOptions = [
    'New Customers Only',
    'Existing Customers Only',
    'Premium Members',
    'First-time Buyers',
    'Students',
    'Senior Citizens'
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
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];

    if (!formData.startDate) {
      setFormData(prev => ({ ...prev, startDate: today }));
    }
    if (!formData.endDate) {
      setFormData(prev => ({ ...prev, endDate: tomorrowStr }));
    }

    if (!formData.couponCode && formData.offerName) {
      const code = formData.offerName
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, '')
        .slice(0, 8) + Math.floor(100 + Math.random() * 900);
      setFormData(prev => ({ ...prev, couponCode: code }));
    }
  }, [formData.offerName]);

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
        if (name === 'offerImage') {
          setOfferImagePreview(previewUrl);
          setFormData(prev => ({ ...prev, [name]: file }));
        } else if (name === 'bannerImage') {
          setBannerImagePreview(previewUrl);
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

  const handleAddRestriction = (restriction) => {
    if (!formData.userRestrictions.includes(restriction)) {
      setFormData(prev => ({
        ...prev,
        userRestrictions: [...prev.userRestrictions, restriction]
      }));
    }
  };

  const removeRestriction = (restriction) => {
    setFormData(prev => ({
      ...prev,
      userRestrictions: prev.userRestrictions.filter(r => r !== restriction)
    }));
  };

  const handleRemoveImage = (type) => {
    if (type === 'offer') {
      if (offerImagePreview) URL.revokeObjectURL(offerImagePreview);
      setOfferImagePreview(null);
      setFormData(prev => ({ ...prev, offerImage: null }));
    } else {
      if (bannerImagePreview) URL.revokeObjectURL(bannerImagePreview);
      setBannerImagePreview(null);
      setFormData(prev => ({ ...prev, bannerImage: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.offerName.trim()) {
      newErrors.offerName = 'Offer name is required';
    } else if (formData.offerName.length < 3) {
      newErrors.offerName = 'Offer name must be at least 3 characters';
    }

    if (!formData.offerType) {
      newErrors.offerType = 'Offer type is required';
    }

    if (!formData.offerValue) {
      newErrors.offerValue = 'Offer value is required';
    } else if (formData.offerType === 'percentage') {
      const val = parseFloat(formData.offerValue);
      if (val < 1 || val > 100) {
        newErrors.offerValue = 'Percentage must be between 1 and 100';
      }
    } else if (formData.offerType === 'fixed') {
      if (parseFloat(formData.offerValue) <= 0) {
        newErrors.offerValue = 'Fixed amount must be greater than 0';
      }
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

    if (formData.maxUsageLimit && parseInt(formData.maxUsageLimit) < 1) {
      newErrors.maxUsageLimit = 'Usage limit must be at least 1';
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
        title: formData.offerName,
        description: formData.offerDescription,
        type: formData.offerType,
        discountPercentage: parseFloat(formData.offerValue),
        startDate: formData.startDate,
        endDate: formData.endDate,
        applicableProducts: formData.applicableProducts,
        applicableCategories: formData.applicableCategories,
        minimumPurchase: parseFloat(formData.minimumPurchase) || 0,
        maximumDiscount: parseFloat(formData.maximumDiscount) || 0,
        image: offerImagePreview || "",
        banner: bannerImagePreview || "",
        couponCode: formData.couponCode,
        status: formData.status,
        displayOrder: parseInt(formData.displayOrder),
        maxUsageLimit: parseInt(formData.maxUsageLimit) || 0,
        userRestrictions: formData.userRestrictions,
        highlightHomepage: formData.highlightHomepage,
        seoTitle: formData.seoTitle,
        seoDescription: formData.seoDescription
      };

      const response = await fetch(isEditing ? `/api/admin/offers/${id}` : '/api/admin/offers', {
        method: isEditing ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        showToast('success', isEditing ? 'Offer updated successfully!' : 'Offer added successfully!');
        if (!isEditing) {
          handleReset();
        } else {
          setTimeout(() => {
            navigate('/admin-dashboard/offer-table');
          }, 1500);
        }
      } else {
        showToast('error', data.message || `Failed to ${isEditing ? 'update' : 'add'} offer`);
      }
    } catch (error) {
      console.error('Add Offer Error:', error);
      showToast('error', 'Failed to add offer. Please check if the server is running.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    if (offerImagePreview) URL.revokeObjectURL(offerImagePreview);
    if (bannerImagePreview) URL.revokeObjectURL(bannerImagePreview);

    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];

    setFormData({
      offerName: '',
      offerDescription: '',
      offerType: '',
      offerValue: '',
      startDate: today,
      endDate: tomorrowStr,
      applicableProducts: [],
      applicableCategories: [],
      minimumPurchase: '',
      maximumDiscount: '',
      offerImage: null,
      bannerImage: null,
      status: 'active',
      displayOrder: 1,
      couponCode: '',
      maxUsageLimit: '',
      userRestrictions: [],
      highlightHomepage: false,
      seoTitle: '',
      seoDescription: ''
    });

    setOfferImagePreview(null);
    setBannerImagePreview(null);
    setUserRestrictionInput('');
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

  const getOfferTypeIcon = () => {
    const type = offerTypes.find(t => t.value === formData.offerType);
    return type?.icon || Percent;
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
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-amber-500 to-orange-600 rounded-2xl mb-4">
            <Tag className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{isEditing ? 'Edit Offer' : 'Create New Offer'}</h1>
          <p className="text-gray-600">{isEditing ? 'Update the offer details' : 'Add special offers and promotions to boost sales'}</p>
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
                    <Type className="w-5 h-5 mr-2 text-amber-600" />
                    Basic Offer Details
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Offer Name <span className="text-red-500">*</span>
                      </label>
                      <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                        <input
                          type="text"
                          name="offerName"
                          value={formData.offerName}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 rounded-lg border ${errors.offerName ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors`}
                          placeholder="e.g., Summer Sale, Black Friday Discount"
                        />
                      </motion.div>
                      <AnimatePresence>
                        {errors.offerName && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-2 text-sm text-red-600 flex items-center"
                          >
                            <AlertCircle className="w-4 h-4 mr-1" />
                            {errors.offerName}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Offer Description
                      </label>
                      <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                        <textarea
                          name="offerDescription"
                          value={formData.offerDescription}
                          onChange={handleInputChange}
                          rows="3"
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
                          placeholder="Describe your offer..."
                        />
                      </motion.div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Offer Type <span className="text-red-500">*</span>
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                          <select
                            name="offerType"
                            value={formData.offerType}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-3 rounded-lg border ${errors.offerType ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors`}
                          >
                            {offerTypes.map((type) => (
                              <option key={type.value} value={type.value}>
                                {type.label}
                              </option>
                            ))}
                          </select>
                        </motion.div>
                        <AnimatePresence>
                          {errors.offerType && (
                            <motion.p
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-2 text-sm text-red-600 flex items-center"
                            >
                              <AlertCircle className="w-4 h-4 mr-1" />
                              {errors.offerType}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Offer Value <span className="text-red-500">*</span>
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover" className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            {formData.offerType === 'percentage' ? (
                              <Percent className="w-4 h-4 text-gray-400" />
                            ) : formData.offerType === 'fixed' ? (
                              <DollarSign className="w-4 h-4 text-gray-400" />
                            ) : (
                              <Tag className="w-4 h-4 text-gray-400" />
                            )}
                          </div>
                          <input
                            type="number"
                            name="offerValue"
                            value={formData.offerValue}
                            onChange={handleInputChange}
                            min={formData.offerType === 'percentage' ? "1" : "0.01"}
                            max={formData.offerType === 'percentage' ? "100" : ""}
                            step={formData.offerType === 'percentage' ? "0.1" : "0.01"}
                            className={`w-full ${formData.offerType === 'percentage' ? 'pl-10' : 'pl-10'} pr-4 py-3 rounded-lg border ${errors.offerValue ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors`}
                            placeholder={formData.offerType === 'percentage' ? '10.5' : '25.00'}
                          />
                        </motion.div>
                        <AnimatePresence>
                          {errors.offerValue && (
                            <motion.p
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-2 text-sm text-red-600 flex items-center"
                            >
                              <AlertCircle className="w-4 h-4 mr-1" />
                              {errors.offerValue}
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
                            className={`w-full pl-10 pr-4 py-3 rounded-lg border ${errors.startDate ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors`}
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
                            className={`w-full pl-10 pr-4 py-3 rounded-lg border ${errors.endDate ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors`}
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
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                    <Filter className="w-5 h-5 mr-2 text-amber-600" />
                    Applicability & Restrictions
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Applicable Products
                      </label>
                      <div className="border border-gray-300 rounded-lg p-3 max-h-48 overflow-y-auto">
                        {productOptions.map((product) => (
                          <div key={product.id} className="flex items-center mb-2 last:mb-0">
                            <input
                              type="checkbox"
                              id={`product-${product.id}`}
                              checked={formData.applicableProducts.includes(product.id)}
                              onChange={() => handleMultiSelect('applicableProducts', product.id)}
                              className="w-4 h-4 text-amber-600 rounded focus:ring-amber-500"
                            />
                            <label htmlFor={`product-${product.id}`} className="ml-2 text-sm text-gray-700">
                              {product.name} <span className="text-gray-500">({product.category})</span>
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Applicable Categories
                      </label>
                      <div className="border border-gray-300 rounded-lg p-3 max-h-40 overflow-y-auto">
                        {categoryOptions.map((category) => (
                          <div key={category.id} className="flex items-center mb-2 last:mb-0">
                            <input
                              type="checkbox"
                              id={`category-${category.id}`}
                              checked={formData.applicableCategories.includes(category.id)}
                              onChange={() => handleMultiSelect('applicableCategories', category.id)}
                              className="w-4 h-4 text-amber-600 rounded focus:ring-amber-500"
                            />
                            <label htmlFor={`category-${category.id}`} className="ml-2 text-sm text-gray-700">
                              {category.name}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Minimum Purchase ($)
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover" className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <DollarSign className="w-4 h-4 text-gray-400" />
                          </div>
                          <input
                            type="number"
                            name="minimumPurchase"
                            value={formData.minimumPurchase}
                            onChange={handleInputChange}
                            min="0"
                            step="0.01"
                            className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
                            placeholder="0.00"
                          />
                        </motion.div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Max Discount ($)
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover" className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <DollarSign className="w-4 h-4 text-gray-400" />
                          </div>
                          <input
                            type="number"
                            name="maximumDiscount"
                            value={formData.maximumDiscount}
                            onChange={handleInputChange}
                            min="0"
                            step="0.01"
                            className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
                            placeholder="No limit"
                          />
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                    <ImageIcon className="w-5 h-5 mr-2 text-amber-600" />
                    Media & Visuals
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Offer Image
                      </label>
                      <motion.div
                        whileHover={{ scale: 1.01 }}
                        className={`relative border-2 ${offerImagePreview ? 'border-green-500' : 'border-dashed border-gray-300'} rounded-xl p-6 text-center cursor-pointer transition-colors hover:border-amber-400`}
                        onClick={() => document.getElementById('offerImage').click()}
                      >
                        <input
                          type="file"
                          id="offerImage"
                          name="offerImage"
                          onChange={handleInputChange}
                          accept="image/*"
                          className="hidden"
                        />

                        {offerImagePreview ? (
                          <div className="relative">
                            <img
                              src={offerImagePreview}
                              alt="Offer Preview"
                              className="w-full h-48 object-cover rounded-lg"
                            />
                            <motion.button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRemoveImage('offer');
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
                            <p className="text-gray-600 mb-1">Click to upload offer image</p>
                            <p className="text-sm text-gray-500">PNG, JPG, GIF up to 5MB</p>
                          </div>
                        )}
                      </motion.div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Banner Image
                      </label>
                      <motion.div
                        whileHover={{ scale: 1.01 }}
                        className={`relative border-2 ${bannerImagePreview ? 'border-green-500' : 'border-dashed border-gray-300'} rounded-xl p-6 text-center cursor-pointer transition-colors hover:border-amber-400`}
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
                            <p className="text-sm text-gray-500">PNG, JPG, GIF up to 10MB</p>
                          </div>
                        )}
                      </motion.div>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                    <Hash className="w-5 h-5 mr-2 text-amber-600" />
                    Coupon & Usage
                  </h2>

                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Coupon Code
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover" className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Tag className="w-4 h-4 text-gray-400" />
                          </div>
                          <input
                            type="text"
                            name="couponCode"
                            value={formData.couponCode}
                            onChange={handleInputChange}
                            className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
                            placeholder="e.g., SUMMER25"
                          />
                        </motion.div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Max Usage Limit
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                          <input
                            type="number"
                            name="maxUsageLimit"
                            value={formData.maxUsageLimit}
                            onChange={handleInputChange}
                            min="1"
                            className={`w-full px-4 py-3 rounded-lg border ${errors.maxUsageLimit ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors`}
                            placeholder="Unlimited"
                          />
                        </motion.div>
                        <AnimatePresence>
                          {errors.maxUsageLimit && (
                            <motion.p
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-2 text-sm text-red-600 flex items-center"
                            >
                              <AlertCircle className="w-4 h-4 mr-1" />
                              {errors.maxUsageLimit}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        User Restrictions
                      </label>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {userRestrictionOptions.map((restriction) => (
                          <button
                            key={restriction}
                            type="button"
                            onClick={() => handleAddRestriction(restriction)}
                            className={`px-3 py-1 rounded-full text-sm ${formData.userRestrictions.includes(restriction) ? 'bg-amber-100 text-amber-800' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}
                          >
                            {restriction}
                          </button>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {formData.userRestrictions.map((restriction) => (
                          <motion.span
                            key={restriction}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-amber-100 text-amber-800"
                          >
                            <Users className="w-3 h-3 mr-1" />
                            {restriction}
                            <button
                              type="button"
                              onClick={() => removeRestriction(restriction)}
                              className="ml-2 text-amber-600 hover:text-amber-800"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                    <ArrowUpDown className="w-5 h-5 mr-2 text-amber-600" />
                    Display & SEO
                  </h2>

                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Display Order <span className="text-red-500">*</span>
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                          <input
                            type="number"
                            name="displayOrder"
                            value={formData.displayOrder}
                            onChange={handleInputChange}
                            min="1"
                            className={`w-full px-4 py-3 rounded-lg border ${errors.displayOrder ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors`}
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
                              <AlertCircle className="w-4 h-4 mr-1" />
                              {errors.displayOrder}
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
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
                          >
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                            <option value="upcoming">Upcoming</option>
                          </select>
                        </motion.div>
                      </div>
                    </div>

                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="highlightHomepage"
                        name="highlightHomepage"
                        checked={formData.highlightHomepage}
                        onChange={handleInputChange}
                        className="w-5 h-5 text-amber-600 rounded focus:ring-amber-500"
                      />
                      <label htmlFor="highlightHomepage" className="ml-3 flex items-center text-sm font-medium text-gray-700">
                        <Star className="w-4 h-4 mr-2 text-yellow-500" />
                        Highlight on Homepage
                      </label>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        SEO Title
                      </label>
                      <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                        <input
                          type="text"
                          name="seoTitle"
                          value={formData.seoTitle}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
                          placeholder="SEO optimized title"
                        />
                      </motion.div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        SEO Description
                      </label>
                      <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                        <textarea
                          name="seoDescription"
                          value={formData.seoDescription}
                          onChange={handleInputChange}
                          rows="2"
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
                          placeholder="Meta description for SEO..."
                        />
                      </motion.div>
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
                  className={`flex-1 flex items-center justify-center px-6 py-3 rounded-lg font-medium transition-colors ${isSubmitting ? 'bg-amber-400 cursor-not-allowed' : 'bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700'} text-white`}
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-5 h-5 mr-3 border-2 border-white border-t-transparent rounded-full"
                      />
                      {isEditing ? 'Updating Offer...' : 'Creating Offer...'}
                    </>
                  ) : (
                    <>
                      <Save className="w-5 h-5 mr-2" />
                      {isEditing ? 'Update Offer' : 'Create Offer'}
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

export default AddOffer;
