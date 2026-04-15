import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams } from 'react-router-dom';
import {
  Upload,
  X,
  Check,
  AlertCircle,
  Calendar,
  Type,
  FileText,
  Tag,
  MapPin,
  User,
  Phone,
  Video,
  DollarSign,
  Percent,
  Clock,
  Eye,
  EyeOff,
  Star,
  RotateCcw,
  Save,
  Image as ImageIcon
} from 'lucide-react';

const AddEvent = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    eventName: '',
    eventDescription: '',
    eventType: '',
    startDateTime: '',
    endDateTime: '',
    eventLocation: '',
    organizerName: '',
    organizerContact: '',
    eventBanner: null,
    eventVideoUrl: '',
    ticketPrice: '',
    discount: '',
    status: 'active',
    isFeatured: false,
    tags: [],
    existingBanner: '', // Track existing banner
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [tagInput, setTagInput] = useState('');
  const [bannerPreview, setBannerPreview] = useState(null);
  const [toastMessage, setToastMessage] = useState({ type: '', text: '' });

  const eventTypes = [
    { value: '', label: 'Select Event Type' },
    { value: 'sale', label: 'Sale / Discount Event' },
    { value: 'launch', label: 'Product Launch' },
    { value: 'workshop', label: 'Workshop / Seminar' },
    { value: 'festival', label: 'Festival / Fair' },
    { value: 'competition', label: 'Competition' },
    { value: 'exhibition', label: 'Exhibition' },
    { value: 'webinar', label: 'Webinar' },
    { value: 'charity', label: 'Charity Event' },
  ];

  const showToast = (type, text) => {
    setToastMessage({ type, text });
    setTimeout(() => {
      setToastMessage({ type: '', text: '' });
    }, 3000);
  };

  useEffect(() => {
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const formatDateTime = (date) => {
      return date.toISOString().slice(0, 16);
    };

    if (!id) {
      if (!formData.startDateTime) {
        setFormData(prev => ({ ...prev, startDateTime: formatDateTime(now) }));
      }
      if (!formData.endDateTime) {
        setFormData(prev => ({ ...prev, endDateTime: formatDateTime(tomorrow) }));
      }
    }
  }, [id]);

  useEffect(() => {
    if (id) {
      fetchEventDetails();
    }
  }, [id]);

  const fetchEventDetails = async () => {
    try {
      const response = await fetch(`/api/seller/events/${id}`);
      if (!response.ok) throw new Error('Failed to fetch event details');
      const event = await response.json();

      setFormData({
        eventName: event.title || '',
        eventDescription: event.description || '',
        eventType: event.type || '',
        startDateTime: event.startDate ? new Date(event.startDate).toISOString().slice(0, 16) : '',
        endDateTime: event.endDate ? new Date(event.endDate).toISOString().slice(0, 16) : '',
        eventLocation: event.location || '',
        organizerName: event.organizer || '',
        organizerContact: event.contact || '',
        eventBanner: null,
        eventVideoUrl: event.videoUrl || '',
        ticketPrice: event.ticketPrice || '',
        discount: event.discount || '',
        status: event.status || 'active',
        isFeatured: event.isFeatured || false,
        tags: event.tags || [],
        existingBanner: event.image || ''
      });

      if (event.image) setBannerPreview(event.image);

    } catch (error) {
      console.error('Error fetching event:', error);
      showToast('error', 'Failed to fetch event details');
    }
  };


  const handleInputChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    if (type === 'file') {
      const file = files[0];
      if (file) {
        if (file.size > 10 * 1024 * 1024) {
          showToast('error', 'File size must be less than 10MB');
          return;
        }

        if (bannerPreview && !bannerPreview.startsWith('/uploads')) URL.revokeObjectURL(bannerPreview);
        const previewUrl = URL.createObjectURL(file);
        setBannerPreview(previewUrl);
        setFormData(prev => ({ ...prev, [name]: file }));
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

  const handleTagAdd = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const tag = tagInput.trim();
      if (tag && !formData.tags.includes(tag)) {
        if (formData.tags.length >= 10) {
          showToast('error', 'Maximum 10 tags allowed');
          return;
        }
        setFormData(prev => ({
          ...prev,
          tags: [...prev.tags, tag]
        }));
        setTagInput('');
      }
    }
  };

  const removeTag = (index) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter((_, i) => i !== index)
    }));
  };

  const handleRemoveBanner = () => {
    if (bannerPreview && !bannerPreview.startsWith('/uploads')) URL.revokeObjectURL(bannerPreview);
    setBannerPreview(null);
    setFormData(prev => ({ ...prev, eventBanner: null, existingBanner: '' }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.eventName.trim()) {
      newErrors.eventName = 'Event name is required';
    } else if (formData.eventName.length < 3) {
      newErrors.eventName = 'Event name must be at least 3 characters';
    }

    if (!formData.eventDescription.trim()) {
      newErrors.eventDescription = 'Event description is required';
    } else if (formData.eventDescription.length < 20) {
      newErrors.eventDescription = 'Description must be at least 20 characters';
    }

    if (!formData.eventType) {
      newErrors.eventType = 'Event type is required';
    }

    if (!formData.startDateTime) {
      newErrors.startDateTime = 'Start date & time is required';
    }

    if (!formData.endDateTime) {
      newErrors.endDateTime = 'End date & time is required';
    } else if (new Date(formData.endDateTime) <= new Date(formData.startDateTime)) {
      newErrors.endDateTime = 'End date must be after start date';
    }

    if (!formData.eventLocation.trim()) {
      newErrors.eventLocation = 'Event location is required';
    }

    if (!formData.organizerName.trim()) {
      newErrors.organizerName = 'Organizer name is required';
    }

    if (!formData.organizerContact.trim()) {
      newErrors.organizerContact = 'Organizer contact is required';
    }

    if (!formData.ticketPrice) {
      newErrors.ticketPrice = 'Ticket price is required';
    } else if (parseFloat(formData.ticketPrice) < 0) {
      newErrors.ticketPrice = 'Ticket price cannot be negative';
    }

    if (formData.discount && parseFloat(formData.discount) > 100) {
      newErrors.discount = 'Discount cannot exceed 100%';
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

      const formDataToSend = new FormData();
      formDataToSend.append('sellerId', sellerId);
      formDataToSend.append('storeId', storeId);
      formDataToSend.append('title', formData.eventName);
      formDataToSend.append('description', formData.eventDescription);
      formDataToSend.append('type', formData.eventType);
      formDataToSend.append('startDate', formData.startDateTime);
      formDataToSend.append('endDate', formData.endDateTime);
      formDataToSend.append('location', formData.eventLocation);
      formDataToSend.append('organizer', formData.organizerName);
      formDataToSend.append('contact', formData.organizerContact);
      formDataToSend.append('videoUrl', formData.eventVideoUrl);
      formDataToSend.append('ticketPrice', parseFloat(formData.ticketPrice) || 0);
      formDataToSend.append('discount', parseFloat(formData.discount) || 0);
      formDataToSend.append('status', formData.status);
      formDataToSend.append('isFeatured', formData.isFeatured);

      formDataToSend.append('tags', JSON.stringify(formData.tags));

      if (formData.eventBanner) {
        formDataToSend.append('image', formData.eventBanner);
      }

      const url = id ? `/api/seller/events/${id}` : '/api/seller/events';
      const method = id ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method: method,
        body: formDataToSend,
      });

      if (response.ok) {
        showToast('success', id ? 'Event updated successfully!' : 'Event added successfully!');
        if (!id) handleReset();
      } else {
        const data = await response.json();
        showToast('error', data.message || (id ? 'Failed to update event' : 'Failed to add event'));
      }
    } catch (error) {
      console.error('Event Save Error:', error);
      showToast('error', error.message || 'Failed to save event. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    if (bannerPreview && !bannerPreview.startsWith('/uploads')) URL.revokeObjectURL(bannerPreview);

    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const formatDateTime = (date) => {
      return date.toISOString().slice(0, 16);
    };

    setFormData({
      eventName: '',
      eventDescription: '',
      eventType: '',
      startDateTime: formatDateTime(now),
      endDateTime: formatDateTime(tomorrow),
      eventLocation: '',
      organizerName: '',
      organizerContact: '',
      eventBanner: null,
      eventVideoUrl: '',
      ticketPrice: '',
      discount: '',
      status: 'active',
      isFeatured: false,
      tags: [],
    });

    setBannerPreview(null);
    setTagInput('');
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

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-orange-600 to-red-600 rounded-2xl mb-4">
            <Calendar className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{id ? 'Edit Event' : 'Add New Event'}</h1>
          <p className="text-gray-600">{id ? 'Update your event details' : 'Create a new event for your eCommerce store'}</p>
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
                    <Type className="w-5 h-5 mr-2 text-orange-600" />
                    Event Information
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Event Name <span className="text-red-500">*</span>
                      </label>
                      <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                        <input
                          type="text"
                          name="eventName"
                          value={formData.eventName}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 rounded-lg border ${errors.eventName ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors`}
                          placeholder="Enter event name"
                        />
                      </motion.div>
                      <AnimatePresence>
                        {errors.eventName && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-2 text-sm text-red-600 flex items-center"
                          >
                            <AlertCircle className="w-4 h-4 mr-1" />
                            {errors.eventName}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Event Description <span className="text-red-500">*</span>
                      </label>
                      <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                        <textarea
                          name="eventDescription"
                          value={formData.eventDescription}
                          onChange={handleInputChange}
                          rows="4"
                          className={`w-full px-4 py-3 rounded-lg border ${errors.eventDescription ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors`}
                          placeholder="Describe your event..."
                        />
                      </motion.div>
                      <AnimatePresence>
                        {errors.eventDescription && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-2 text-sm text-red-600 flex items-center"
                          >
                            <AlertCircle className="w-4 h-4 mr-1" />
                            {errors.eventDescription}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Event Type <span className="text-red-500">*</span>
                      </label>
                      <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                        <select
                          name="eventType"
                          value={formData.eventType}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 rounded-lg border ${errors.eventType ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors`}
                        >
                          {eventTypes.map((type) => (
                            <option key={type.value} value={type.value}>
                              {type.label}
                            </option>
                          ))}
                        </select>
                      </motion.div>
                      <AnimatePresence>
                        {errors.eventType && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-2 text-sm text-red-600 flex items-center"
                          >
                            <AlertCircle className="w-4 h-4 mr-1" />
                            {errors.eventType}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Start Date & Time <span className="text-red-500">*</span>
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover" className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Clock className="w-4 h-4 text-gray-400" />
                          </div>
                          <input
                            type="datetime-local"
                            name="startDateTime"
                            value={formData.startDateTime}
                            onChange={handleInputChange}
                            className={`w-full pl-10 pr-4 py-3 rounded-lg border ${errors.startDateTime ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors`}
                          />
                        </motion.div>
                        <AnimatePresence>
                          {errors.startDateTime && (
                            <motion.p
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-2 text-sm text-red-600 flex items-center"
                            >
                              <AlertCircle className="w-4 h-4 mr-1" />
                              {errors.startDateTime}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          End Date & Time <span className="text-red-500">*</span>
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover" className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Clock className="w-4 h-4 text-gray-400" />
                          </div>
                          <input
                            type="datetime-local"
                            name="endDateTime"
                            value={formData.endDateTime}
                            onChange={handleInputChange}
                            className={`w-full pl-10 pr-4 py-3 rounded-lg border ${errors.endDateTime ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors`}
                          />
                        </motion.div>
                        <AnimatePresence>
                          {errors.endDateTime && (
                            <motion.p
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-2 text-sm text-red-600 flex items-center"
                            >
                              <AlertCircle className="w-4 h-4 mr-1" />
                              {errors.endDateTime}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                    <MapPin className="w-5 h-5 mr-2 text-orange-600" />
                    Location & Organizer
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Event Location <span className="text-red-500">*</span>
                      </label>
                      <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover" className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <MapPin className="w-4 h-4 text-gray-400" />
                        </div>
                        <input
                          type="text"
                          name="eventLocation"
                          value={formData.eventLocation}
                          onChange={handleInputChange}
                          className={`w-full pl-10 pr-4 py-3 rounded-lg border ${errors.eventLocation ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors`}
                          placeholder="Enter event venue or location"
                        />
                      </motion.div>
                      <AnimatePresence>
                        {errors.eventLocation && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-2 text-sm text-red-600 flex items-center"
                          >
                            <AlertCircle className="w-4 h-4 mr-1" />
                            {errors.eventLocation}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Organizer Name <span className="text-red-500">*</span>
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover" className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <User className="w-4 h-4 text-gray-400" />
                          </div>
                          <input
                            type="text"
                            name="organizerName"
                            value={formData.organizerName}
                            onChange={handleInputChange}
                            className={`w-full pl-10 pr-4 py-3 rounded-lg border ${errors.organizerName ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors`}
                            placeholder="Organizer name"
                          />
                        </motion.div>
                        <AnimatePresence>
                          {errors.organizerName && (
                            <motion.p
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-2 text-sm text-red-600 flex items-center"
                            >
                              <AlertCircle className="w-4 h-4 mr-1" />
                              {errors.organizerName}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Organizer Contact <span className="text-red-500">*</span>
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover" className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Phone className="w-4 h-4 text-gray-400" />
                          </div>
                          <input
                            type="text"
                            name="organizerContact"
                            value={formData.organizerContact}
                            onChange={handleInputChange}
                            className={`w-full pl-10 pr-4 py-3 rounded-lg border ${errors.organizerContact ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors`}
                            placeholder="Email or phone number"
                          />
                        </motion.div>
                        <AnimatePresence>
                          {errors.organizerContact && (
                            <motion.p
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-2 text-sm text-red-600 flex items-center"
                            >
                              <AlertCircle className="w-4 h-4 mr-1" />
                              {errors.organizerContact}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                    <ImageIcon className="w-5 h-5 mr-2 text-orange-600" />
                    Media & Pricing
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Event Banner Image
                      </label>
                      <motion.div
                        whileHover={{ scale: 1.01 }}
                        className={`relative border-2 ${bannerPreview ? 'border-green-500' : 'border-dashed border-gray-300'} rounded-xl p-6 text-center cursor-pointer transition-colors hover:border-orange-400`}
                        onClick={() => document.getElementById('eventBanner').click()}
                      >
                        <input
                          type="file"
                          id="eventBanner"
                          name="eventBanner"
                          onChange={handleInputChange}
                          accept="image/*"
                          className="hidden"
                        />

                        {bannerPreview ? (
                          <div className="relative">
                            <img
                              src={bannerPreview}
                              alt="Banner Preview"
                              className="w-full h-48 object-cover rounded-lg"
                            />
                            <motion.button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRemoveBanner();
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
                            <p className="text-gray-600 mb-1">Click to upload event banner</p>
                            <p className="text-sm text-gray-500">PNG, JPG, GIF up to 10MB</p>
                          </div>
                        )}
                      </motion.div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Event Video URL
                      </label>
                      <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover" className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Video className="w-4 h-4 text-gray-400" />
                        </div>
                        <input
                          type="url"
                          name="eventVideoUrl"
                          value={formData.eventVideoUrl}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                          placeholder="https://example.com/video.mp4"
                        />
                      </motion.div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Ticket Price <span className="text-red-500">*</span>
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover" className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <span className="text-gray-500">$</span>
                          </div>
                          <input
                            type="number"
                            name="ticketPrice"
                            value={formData.ticketPrice}
                            onChange={handleInputChange}
                            min="0"
                            step="0.01"
                            className={`w-full pl-8 pr-4 py-3 rounded-lg border ${errors.ticketPrice ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors`}
                            placeholder="0.00"
                          />
                        </motion.div>
                        <AnimatePresence>
                          {errors.ticketPrice && (
                            <motion.p
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-2 text-sm text-red-600 flex items-center"
                            >
                              <AlertCircle className="w-4 h-4 mr-1" />
                              {errors.ticketPrice}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Discount (%)
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover" className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Percent className="w-4 h-4 text-gray-400" />
                          </div>
                          <input
                            type="number"
                            name="discount"
                            value={formData.discount}
                            onChange={handleInputChange}
                            min="0"
                            max="100"
                            step="0.1"
                            className={`w-full pl-10 pr-4 py-3 rounded-lg border ${errors.discount ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors`}
                            placeholder="0.0"
                          />
                        </motion.div>
                        <AnimatePresence>
                          {errors.discount && (
                            <motion.p
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-2 text-sm text-red-600 flex items-center"
                            >
                              <AlertCircle className="w-4 h-4 mr-1" />
                              {errors.discount}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                    <Tag className="w-5 h-5 mr-2 text-orange-600" />
                    Tags & Settings
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        SEO Keywords / Tags
                      </label>
                      <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                        <input
                          type="text"
                          value={tagInput}
                          onChange={(e) => setTagInput(e.target.value)}
                          onKeyDown={handleTagAdd}
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                          placeholder="Type tags and press Enter or comma"
                        />
                      </motion.div>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {formData.tags.map((tag, index) => (
                          <motion.span
                            key={index}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-orange-100 text-orange-800"
                          >
                            <Tag className="w-3 h-3 mr-1" />
                            {tag}
                            <button
                              type="button"
                              onClick={() => removeTag(index)}
                              className="ml-2 text-orange-600 hover:text-orange-800"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </motion.span>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Event Status
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                          <select
                            name="status"
                            value={formData.status}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                          >
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                            <option value="upcoming">Upcoming</option>
                            <option value="completed">Completed</option>
                          </select>
                        </motion.div>
                      </div>

                      <div className="flex items-center justify-center sm:justify-start mt-6">
                        <input
                          type="checkbox"
                          id="isFeatured"
                          name="isFeatured"
                          checked={formData.isFeatured}
                          onChange={handleInputChange}
                          className="w-5 h-5 text-orange-600 rounded focus:ring-orange-500"
                        />
                        <label htmlFor="isFeatured" className="ml-3 flex items-center text-sm font-medium text-gray-700">
                          <Star className="w-4 h-4 mr-2 text-yellow-500" />
                          Featured Event
                        </label>
                      </div>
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
                  className={`flex-1 flex items-center justify-center px-6 py-3 rounded-lg font-medium transition-colors ${isSubmitting ? 'bg-orange-400 cursor-not-allowed' : 'bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700'} text-white`}
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-5 h-5 mr-3 border-2 border-white border-t-transparent rounded-full"
                      />
                      Adding Event...
                    </>
                  ) : (
                    <>
                      <Save className="w-5 h-5 mr-2" />
                      Add Event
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

export default AddEvent;
