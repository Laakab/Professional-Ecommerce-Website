import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Upload,
  Image as ImageIcon,
  X,
  Check,
  AlertCircle,
  FolderPlus,
  Type,
  FileText,
  Layers,
  Link,
  Tag,
  Eye,
  EyeOff,
  Star,
  ArrowUpDown,
  RotateCcw,
  Save,
  Info,
  CheckCircle,
  XCircle
} from 'lucide-react';

// Custom Toast Component
const Toast = ({ message, type, onClose }) => {
  const bgColor = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    info: 'bg-blue-500',
    warning: 'bg-yellow-500'
  };

  const icon = {
    success: <CheckCircle className="w-5 h-5" />,
    error: <XCircle className="w-5 h-5" />,
    info: <Info className="w-5 h-5" />,
    warning: <AlertCircle className="w-5 h-5" />
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={`${bgColor[type]} text-white rounded-lg shadow-lg p-4 mb-2 flex items-center justify-between min-w-[300px]`}
    >
      <div className="flex items-center">
        <div className="mr-3">
          {icon[type]}
        </div>
        <span className="font-medium">{message}</span>
      </div>
      <button
        onClick={onClose}
        className="ml-4 text-white hover:text-gray-200"
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
};

// Toast Container Component
const ToastContainer = ({ toasts, removeToast }) => {
  return (
    <div className="fixed top-4 right-4 z-50">
      <AnimatePresence>
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

const AddCategory = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [formData, setFormData] = useState({
    categoryName: '',
    categoryDescription: '',
    parentCategory: '',
    categoryImage: null,
    categoryBanner: null,
    seoTitle: '',
    seoKeywords: [],
    seoDescription: '',
    status: 'active',
    displayOrder: 1,
    isFeatured: false,
    categorySlug: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [keywordInput, setKeywordInput] = useState('');
  const [imagePreview, setImagePreview] = useState(null);
  const [bannerPreview, setBannerPreview] = useState(null);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    if (isEditing) {
      fetchCategory();
    }
  }, [id]);

  const fetchCategory = async () => {
    try {
      const response = await fetch(`/api/admin/categories/${id}`);
      if (response.ok) {
        const data = await response.json();
        setFormData({
          categoryName: data.name || '',
          categoryDescription: data.description || '',
          parentCategory: data.parentCategory || '',
          categoryImage: null,
          categoryBanner: null,
          seoTitle: data.seoTitle || '',
          seoKeywords: data.seoKeywords || [],
          seoDescription: data.seoDescription || '',
          status: data.status || 'active',
          displayOrder: data.displayOrder || 1,
          isFeatured: data.isFeatured || false,
          categorySlug: data.slug || '',
        });
        if (data.image) setImagePreview(data.image);
        if (data.banner) setBannerPreview(data.banner);
      } else {
        showToast('Failed to fetch category data', 'error');
      }
    } catch (err) {
      console.error('Fetch Category Error:', err);
      showToast('Error loading category data', 'error');
    }
  };

  const parentCategories = [
    { value: '', label: 'No Parent Category' },
    { value: 'electronics', label: 'Electronics' },
    { value: 'fashion', label: 'Fashion' },
    { value: 'home', label: 'Home & Garden' },
    { value: 'sports', label: 'Sports & Outdoors' },
    { value: 'books', label: 'Books & Media' },
  ];

  // Toast function
  const showToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);

    // Auto remove after 3 seconds
    setTimeout(() => {
      removeToast(id);
    }, 3000);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  useEffect(() => {
    if (formData.categoryName) {
      const slug = formData.categoryName
        .toLowerCase()
        .replace(/[^\w\s]/gi, '')
        .replace(/\s+/g, '-');
      setFormData(prev => ({ ...prev, categorySlug: slug }));
    }
  }, [formData.categoryName]);

  const handleInputChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    if (type === 'file') {
      const file = files[0];
      if (file) {
        const previewUrl = URL.createObjectURL(file);
        if (name === 'categoryImage') {
          setImagePreview(previewUrl);
          setFormData(prev => ({ ...prev, [name]: file }));
        } else if (name === 'categoryBanner') {
          setBannerPreview(previewUrl);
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

  const handleKeywordAdd = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const keyword = keywordInput.trim();
      if (keyword && !formData.seoKeywords.includes(keyword)) {
        setFormData(prev => ({
          ...prev,
          seoKeywords: [...prev.seoKeywords, keyword]
        }));
        setKeywordInput('');
      }
    }
  };

  const removeKeyword = (index) => {
    setFormData(prev => ({
      ...prev,
      seoKeywords: prev.seoKeywords.filter((_, i) => i !== index)
    }));
  };

  const handleRemoveImage = (type) => {
    if (type === 'image') {
      if (imagePreview) URL.revokeObjectURL(imagePreview);
      setImagePreview(null);
      setFormData(prev => ({ ...prev, categoryImage: null }));
    } else {
      if (bannerPreview) URL.revokeObjectURL(bannerPreview);
      setBannerPreview(null);
      setFormData(prev => ({ ...prev, categoryBanner: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.categoryName.trim()) {
      newErrors.categoryName = 'Category name is required';
    }

    if (!formData.categorySlug.trim()) {
      newErrors.categorySlug = 'Category slug is required';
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
      showToast('Please fix the errors before submitting', 'error');
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        name: formData.categoryName,
        description: formData.categoryDescription,
        parentCategory: formData.parentCategory,
        image: imagePreview || "",
        banner: bannerPreview || "",
        seoTitle: formData.seoTitle,
        seoKeywords: formData.seoKeywords,
        seoDescription: formData.seoDescription,
        status: formData.status,
        displayOrder: parseInt(formData.displayOrder),
        isFeatured: formData.isFeatured,
        slug: formData.categorySlug
      };

      const response = await fetch(isEditing ? `/api/admin/categories/${id}` : '/api/admin/categories', {
        method: isEditing ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        showToast(isEditing ? 'Category updated successfully!' : 'Category added successfully!', 'success');

        if (!isEditing) {
          // Clean up object URLs
          if (imagePreview) URL.revokeObjectURL(imagePreview);
          if (bannerPreview) URL.revokeObjectURL(bannerPreview);

          setFormData({
            categoryName: '',
            categoryDescription: '',
            parentCategory: '',
            categoryImage: null,
            categoryBanner: null,
            seoTitle: '',
            seoKeywords: [],
            seoDescription: '',
            status: 'active',
            displayOrder: 1,
            isFeatured: false,
            categorySlug: '',
          });

          setImagePreview(null);
          setBannerPreview(null);
          setKeywordInput('');
          setErrors({});
        } else {
          setTimeout(() => {
            navigate('/admin-dashboard/category-table');
          }, 1500);
        }
      } else {
        showToast(data.message || `Failed to ${isEditing ? 'update' : 'add'} category`, 'error');
      }
    } catch (error) {
      console.error('Add Category Error:', error);
      showToast(error.message || 'Failed to add category. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    // Clean up object URLs
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    if (bannerPreview) URL.revokeObjectURL(bannerPreview);

    setFormData({
      categoryName: '',
      categoryDescription: '',
      parentCategory: '',
      categoryImage: null,
      categoryBanner: null,
      seoTitle: '',
      seoKeywords: [],
      seoDescription: '',
      status: 'active',
      displayOrder: 1,
      isFeatured: false,
      categorySlug: '',
    });
    setImagePreview(null);
    setBannerPreview(null);
    setKeywordInput('');
    setErrors({});
    showToast('Form reset successfully', 'info');
  };

  const inputVariants = {
    focus: { scale: 1.02, transition: { duration: 0.2 } },
    blur: { scale: 1, transition: { duration: 0.2 } }
  };

  const buttonVariants = {
    hover: { scale: 1.05, transition: { duration: 0.2 } },
    tap: { scale: 0.95, transition: { duration: 0.1 } }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4 sm:px-6 lg:px-8">
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl mb-4">
            <FolderPlus className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{isEditing ? 'Edit Category' : 'Add New Category'}</h1>
          <p className="text-gray-600">{isEditing ? 'Update the category details' : 'Create a new product category for your eCommerce store'}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white rounded-2xl shadow-xl overflow-hidden"
        >
          <form onSubmit={handleSubmit} className="p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Column - Basic Information */}
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                    <Type className="w-5 h-5 mr-2 text-blue-600" />
                    Basic Information
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Category Name <span className="text-red-500">*</span>
                      </label>
                      <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                        <input
                          type="text"
                          name="categoryName"
                          value={formData.categoryName}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 rounded-lg border ${errors.categoryName ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors`}
                          placeholder="Enter category name"
                        />
                      </motion.div>
                      <AnimatePresence>
                        {errors.categoryName && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-2 text-sm text-red-600 flex items-center"
                          >
                            <AlertCircle className="w-4 h-4 mr-1" />
                            {errors.categoryName}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Category Description
                      </label>
                      <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                        <textarea
                          name="categoryDescription"
                          value={formData.categoryDescription}
                          onChange={handleInputChange}
                          rows="4"
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          placeholder="Describe this category..."
                        />
                      </motion.div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Parent Category
                      </label>
                      <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                        <select
                          name="parentCategory"
                          value={formData.parentCategory}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        >
                          {parentCategories.map((category) => (
                            <option key={category.value} value={category.value}>
                              {category.label}
                            </option>
                          ))}
                        </select>
                      </motion.div>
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
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          >
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                          </select>
                        </motion.div>
                      </div>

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
                            className={`w-full px-4 py-3 rounded-lg border ${errors.displayOrder ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors`}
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
                    </div>

                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="isFeatured"
                        name="isFeatured"
                        checked={formData.isFeatured}
                        onChange={handleInputChange}
                        className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                      />
                      <label htmlFor="isFeatured" className="ml-3 flex items-center text-sm font-medium text-gray-700">
                        <Star className="w-4 h-4 mr-2 text-yellow-500" />
                        Featured Category
                      </label>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                    <Link className="w-5 h-5 mr-2 text-blue-600" />
                    URL & SEO
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Category Slug <span className="text-red-500">*</span>
                      </label>
                      <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                        <input
                          type="text"
                          name="categorySlug"
                          value={formData.categorySlug}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 rounded-lg border ${errors.categorySlug ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors`}
                          placeholder="category-slug"
                        />
                      </motion.div>
                      <AnimatePresence>
                        {errors.categorySlug && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-2 text-sm text-red-600 flex items-center"
                          >
                            <AlertCircle className="w-4 h-4 mr-1" />
                            {errors.categorySlug}
                          </motion.p>
                        )}
                      </AnimatePresence>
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
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          placeholder="SEO optimized title"
                        />
                      </motion.div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        SEO Keywords
                      </label>
                      <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                        <input
                          type="text"
                          value={keywordInput}
                          onChange={(e) => setKeywordInput(e.target.value)}
                          onKeyDown={handleKeywordAdd}
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          placeholder="Type keywords and press Enter or comma"
                        />
                      </motion.div>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {formData.seoKeywords.map((keyword, index) => (
                          <motion.span
                            key={index}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800"
                          >
                            <Tag className="w-3 h-3 mr-1" />
                            {keyword}
                            <button
                              type="button"
                              onClick={() => removeKeyword(index)}
                              className="ml-2 text-blue-600 hover:text-blue-800"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </motion.span>
                        ))}
                      </div>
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
                          rows="3"
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          placeholder="Meta description for SEO..."
                        />
                      </motion.div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Images */}
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                    <ImageIcon className="w-5 h-5 mr-2 text-blue-600" />
                    Category Images
                  </h2>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Category Image
                      </label>
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className={`relative border-2 ${imagePreview ? 'border-green-500' : 'border-dashed border-gray-300'} rounded-xl p-6 text-center cursor-pointer transition-colors hover:border-blue-400`}
                        onClick={() => document.getElementById('categoryImage').click()}
                      >
                        <input
                          type="file"
                          id="categoryImage"
                          name="categoryImage"
                          onChange={handleInputChange}
                          accept="image/*"
                          className="hidden"
                        />

                        {imagePreview ? (
                          <div className="relative">
                            <img
                              src={imagePreview}
                              alt="Preview"
                              className="w-full h-48 object-cover rounded-lg"
                            />
                            <motion.button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRemoveImage('image');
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
                            <p className="text-gray-600 mb-1">Click to upload category image</p>
                            <p className="text-sm text-gray-500">PNG, JPG, GIF up to 5MB</p>
                          </div>
                        )}
                      </motion.div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Category Banner
                      </label>
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className={`relative border-2 ${bannerPreview ? 'border-green-500' : 'border-dashed border-gray-300'} rounded-xl p-6 text-center cursor-pointer transition-colors hover:border-blue-400`}
                        onClick={() => document.getElementById('categoryBanner').click()}
                      >
                        <input
                          type="file"
                          id="categoryBanner"
                          name="categoryBanner"
                          onChange={handleInputChange}
                          accept="image/*"
                          className="hidden"
                        />

                        {bannerPreview ? (
                          <div className="relative">
                            <img
                              src={bannerPreview}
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
                            <p className="text-gray-600 mb-1">Click to upload category banner</p>
                            <p className="text-sm text-gray-500">PNG, JPG, GIF up to 10MB</p>
                          </div>
                        )}
                      </motion.div>
                    </div>

                    <div className="bg-blue-50 rounded-xl p-6">
                      <h3 className="font-medium text-blue-800 mb-2 flex items-center">
                        <Check className="w-5 h-5 mr-2" />
                        Image Guidelines
                      </h3>
                      <ul className="text-sm text-blue-700 space-y-1">
                        <li>• Category Image: 400x400px recommended</li>
                        <li>• Banner Image: 1200x300px recommended</li>
                        <li>• Use high-quality, clear images</li>
                        <li>• File size: Image up to 5MB, Banner up to 10MB</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-200">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <motion.button
                      type="submit"
                      variants={buttonVariants}
                      whileHover="hover"
                      whileTap="tap"
                      disabled={isSubmitting}
                      className={`flex-1 flex items-center justify-center px-6 py-3 rounded-lg font-medium transition-colors ${isSubmitting ? 'bg-blue-400 cursor-not-allowed' : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700'} text-white`}
                    >
                      {isSubmitting ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-5 h-5 mr-3 border-2 border-white border-t-transparent rounded-full"
                          />
                          {isEditing ? 'Updating Category...' : 'Adding Category...'}
                        </>
                      ) : (
                        <>
                          <Save className="w-5 h-5 mr-2" />
                          {isEditing ? 'Update Category' : 'Add Category'}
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
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default AddCategory;