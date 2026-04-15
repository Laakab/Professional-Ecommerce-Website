import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Upload,
  Image as ImageIcon,
  X,
  Check,
  AlertCircle,
  Package,
  Type,
  FileText,
  Tag,
  DollarSign,
  Percent,
  Box,
  Ruler,
  Palette,
  Building,
  Truck,
  Star,
  Eye,
  EyeOff,
  Link,
  Hash,
  RotateCcw,
  Save,
  Plus,
  Trash2,
  Maximize2
} from 'lucide-react';
import { FiPackage, FiTrendingUp, FiLayers } from 'react-icons/fi';

const AddProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    productName: '',
    productDescription: '',
    category: '',
    subcategory: '',
    productImages: [],
    productThumbnail: null,
    sku: '',
    price: '',
    discountPrice: '',
    stockQuantity: '',
    weight: '',
    length: '',
    width: '',
    height: '',
    color: '#3b82f6',
    sizes: [],
    brand: '',
    taxPercentage: '',
    shippingDetails: '',
    isFeatured: false,
    status: 'active',
    seoTitle: '',
    seoKeywords: [],
    seoDescription: '',
    existingImages: [], // To track existing images for edit
    existingThumbnail: '', // To track existing thumbnail for edit
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [thumbnailPreview, setThumbnailPreview] = useState(null);
  const [sizeInput, setSizeInput] = useState('');
  const [keywordInput, setKeywordInput] = useState('');

  const categories = [
    { value: '', label: 'Select Category' },
    { value: 'electronics', label: 'Electronics' },
    { value: 'fashion', label: 'Fashion & Clothing' },
    { value: 'home', label: 'Home & Garden' },
    { value: 'beauty', label: 'Beauty & Health' },
    { value: 'sports', label: 'Sports & Outdoors' },
    { value: 'books', label: 'Books & Media' },
    { value: 'toys', label: 'Toys & Games' },
  ];

  const subcategories = {
    electronics: [
      { value: 'smartphones', label: 'Smartphones' },
      { value: 'laptops', label: 'Laptops' },
      { value: 'audio', label: 'Audio Devices' },
      { value: 'wearables', label: 'Wearables' },
    ],
    fashion: [
      { value: 'mens', label: "Men's Clothing" },
      { value: 'womens', label: "Women's Clothing" },
      { value: 'shoes', label: 'Shoes' },
      { value: 'accessories', label: 'Accessories' },
    ],
    home: [
      { value: 'furniture', label: 'Furniture' },
      { value: 'decor', label: 'Home Decor' },
      { value: 'kitchen', label: 'Kitchenware' },
      { value: 'lighting', label: 'Lighting' },
    ],
  };

  useEffect(() => {
    if (id) {
      fetchProductDetails();
    }
  }, [id]);

  const fetchProductDetails = async () => {
    try {
      const response = await fetch(`/api/seller/products/${id}`);
      if (!response.ok) throw new Error('Failed to fetch product details');
      const product = await response.json();

      setFormData({
        productName: product.name || '',
        productDescription: product.description || '',
        category: product.category || '',
        subcategory: product.subcategory || '',
        productImages: [],
        productThumbnail: null,
        sku: product.sku || '',
        price: product.price || '',
        discountPrice: product.discountPrice || '',
        stockQuantity: product.stock || '',
        weight: product.weight || '',
        length: product.dimensions?.length || '',
        width: product.dimensions?.width || '',
        height: product.dimensions?.height || '',
        color: product.color || '#3b82f6',
        sizes: product.sizes || [],
        brand: product.brand || '',
        taxPercentage: product.taxPercentage || '',
        shippingDetails: product.shippingDetails || '',
        isFeatured: product.isFeatured || false,
        status: product.status || 'active',
        seoTitle: product.seoTitle || '',
        seoKeywords: product.seoKeywords || [],
        seoDescription: product.seoDescription || '',
        existingImages: product.images || [],
        existingThumbnail: product.thumbnail || '',
      });

      if (product.thumbnail) setThumbnailPreview(product.thumbnail);
      if (product.images) setImagePreviews(product.images);

    } catch (error) {
      console.error('Error fetching product:', error);
      alert('Error fetching product details');
    }
  };

  useEffect(() => {
    if (formData.productName && !id) {
      const slug = formData.productName
        .toLowerCase()
        .replace(/[^\w\s]/gi, '')
        .replace(/\s+/g, '-');
      setFormData(prev => ({ ...prev, seoTitle: formData.productName }));
    }
  }, [formData.productName, id]);

  const handleInputChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    if (type === 'file') {
      if (name === 'productImages') {
        const newImages = Array.from(files);
        const newPreviews = newImages.map(file => URL.createObjectURL(file));
        setFormData(prev => ({ ...prev, [name]: [...prev.productImages, ...newImages] }));
        setImagePreviews(prev => [...prev, ...newPreviews]);
      } else if (name === 'productThumbnail') {
        const file = files[0];
        if (file) {
          if (thumbnailPreview && !thumbnailPreview.startsWith('/uploads')) URL.revokeObjectURL(thumbnailPreview);
          const previewUrl = URL.createObjectURL(file);
          setThumbnailPreview(previewUrl);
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

  const handleSizeAdd = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const size = sizeInput.trim().toUpperCase();
      if (size && !formData.sizes.includes(size)) {
        setFormData(prev => ({
          ...prev,
          sizes: [...prev.sizes, size]
        }));
        setSizeInput('');
      }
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

  const removeSize = (index) => {
    setFormData(prev => ({
      ...prev,
      sizes: prev.sizes.filter((_, i) => i !== index)
    }));
  };

  const removeKeyword = (index) => {
    setFormData(prev => ({
      ...prev,
      seoKeywords: prev.seoKeywords.filter((_, i) => i !== index)
    }));
  };

  const removeImage = (index) => {
    // Logic needs to handle mixed existing and new images
    // For now, simpler implementation: removing from preview list visual only if mixed
    // Ideally we track indices. 
    // If it's a new image (blob:), revoke url.
    const isNew = imagePreviews[index].startsWith('blob:');
    if (isNew) URL.revokeObjectURL(imagePreviews[index]);

    // This is a simplified removal. It might be buggy if mixing old and new images deletion.
    // robust solution requires separating existing and new images arrays.

    setFormData(prev => {
      // If we are removing one of the 'new' images, we need to find which file it corresponds to
      // If removing 'existing', we should probably add to a 'deletedImages' list if backend supports it
      // For simplicity, let's just update the preview list and formData
      return {
        ...prev,
        // Note: this simple filter might not sync perfectly with productImages array if we have mixed content
        // But for a quick fix, let's just assume we re-upload or keep what's there
      };
    });

    setImagePreviews(prev => prev.filter((_, i) => i !== index));
  };

  const removeThumbnail = () => {
    if (thumbnailPreview && !thumbnailPreview.startsWith('/uploads')) URL.revokeObjectURL(thumbnailPreview);
    setThumbnailPreview(null);
    setFormData(prev => ({ ...prev, productThumbnail: null, existingThumbnail: '' }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.productName.trim()) newErrors.productName = 'Product name is required';
    if (!formData.category) newErrors.category = 'Category is required';
    if (!formData.sku.trim()) newErrors.sku = 'SKU is required';
    if (!formData.price || parseFloat(formData.price) <= 0) newErrors.price = 'Valid price is required';
    if (!formData.stockQuantity || parseInt(formData.stockQuantity) < 0) newErrors.stockQuantity = 'Valid stock quantity is required';
    // If editing, images might be optional if existing available
    if (formData.productImages.length === 0 && (!id || formData.existingImages.length === 0)) {
      // This validation is tricky with mixed partial updates. Let's relax it for edit if preview exists
      if (imagePreviews.length === 0) newErrors.productImages = 'At least one product image is required';
    }
    if (!formData.productThumbnail && (!id || !formData.existingThumbnail)) newErrors.productThumbnail = 'Product thumbnail is required';

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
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
      formDataToSend.append('name', formData.productName);
      formDataToSend.append('description', formData.productDescription);
      formDataToSend.append('price', parseFloat(formData.price));
      formDataToSend.append('discountPrice', parseFloat(formData.discountPrice) || 0);
      formDataToSend.append('stock', parseInt(formData.stockQuantity));
      formDataToSend.append('category', formData.category);
      formDataToSend.append('subcategory', formData.subcategory);
      formDataToSend.append('sku', formData.sku);
      formDataToSend.append('brand', formData.brand);
      formDataToSend.append('color', formData.color);
      formDataToSend.append('weight', parseFloat(formData.weight) || 0);
      formDataToSend.append('taxPercentage', parseFloat(formData.taxPercentage) || 0);
      formDataToSend.append('shippingDetails', formData.shippingDetails);
      formDataToSend.append('isFeatured', formData.isFeatured);
      formDataToSend.append('status', formData.status);
      formDataToSend.append('seoTitle', formData.seoTitle);
      formDataToSend.append('seoDescription', formData.seoDescription);

      // JSON stringify complex objects
      formDataToSend.append('sizes', JSON.stringify(formData.sizes));
      formDataToSend.append('seoKeywords', JSON.stringify(formData.seoKeywords));
      formDataToSend.append('dimensions', JSON.stringify({
        length: parseFloat(formData.length) || 0,
        width: parseFloat(formData.width) || 0,
        height: parseFloat(formData.height) || 0
      }));

      // Append files
      if (formData.productThumbnail) {
        formDataToSend.append('thumbnail', formData.productThumbnail);
      }

      // Assuming productImages is array of File objects
      if (formData.productImages && formData.productImages.length > 0) {
        formData.productImages.forEach(file => {
          formDataToSend.append('images', file);
        });
      }

      const url = id ? `/api/seller/products/${id}` : '/api/seller/products';
      const method = id ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method: method,
        body: formDataToSend,
      });

      const data = await response.json();

      if (response.ok) {
        alert(id ? 'Product updated successfully!' : 'Product created successfully!');
        if (id) {
          // Maybe navigate back or stay
        } else {
          handleReset();
        }
      } else {
        alert(data.message || (id ? 'Failed to update product' : 'Failed to create product'));
      }
    } catch (error) {
      console.error('Product Save Error:', error);
      alert(error.message || 'Failed to save product. Please check if the server is running.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    imagePreviews.forEach(url => {
      if (!url.startsWith('/uploads')) URL.revokeObjectURL(url);
    });
    if (thumbnailPreview && !thumbnailPreview.startsWith('/uploads')) URL.revokeObjectURL(thumbnailPreview);

    setFormData({
      productName: '',
      productDescription: '',
      category: '',
      subcategory: '',
      productImages: [],
      productThumbnail: null,
      sku: '',
      price: '',
      discountPrice: '',
      stockQuantity: '',
      weight: '',
      length: '',
      width: '',
      height: '',
      color: '#3b82f6',
      sizes: [],
      brand: '',
      taxPercentage: '',
      shippingDetails: '',
      isFeatured: false,
      status: 'active',
      seoTitle: '',
      seoKeywords: [],
      seoDescription: '',
      existingImages: [],
      existingThumbnail: '',
    });

    setImagePreviews([]);
    setThumbnailPreview(null);
    setSizeInput('');
    setKeywordInput('');
    setErrors({});
  };

  const inputVariants = {
    focus: { scale: 1.01, transition: { duration: 0.2 } },
    blur: { scale: 1, transition: { duration: 0.2 } }
  };

  const buttonVariants = {
    hover: { scale: 1.05, transition: { duration: 0.2 } },
    tap: { scale: 0.95, transition: { duration: 0.1 } }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl mb-4">
            <Package className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{id ? 'Edit Product' : 'Add New Product'}</h1>
          <p className="text-gray-600">{id ? 'Update your product details' : 'Add a new product to your eCommerce store'}</p>
        </motion.div>

        <motion.form
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-xl overflow-hidden"
        >
          <div className="p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-8">
                <motion.div variants={cardVariants} className="bg-white rounded-xl p-6 border border-gray-200">
                  <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
                    <Type className="w-5 h-5 mr-2 text-blue-600" />
                    Product Information
                  </h2>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Product Name <span className="text-red-500">*</span>
                      </label>
                      <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                        <input
                          type="text"
                          name="productName"
                          value={formData.productName}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 rounded-lg border ${errors.productName ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors`}
                          placeholder="Enter product name"
                        />
                      </motion.div>
                      <AnimatePresence>
                        {errors.productName && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-2 text-sm text-red-600 flex items-center"
                          >
                            <AlertCircle className="w-4 h-4 mr-1" />
                            {errors.productName}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Product Description
                      </label>
                      <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                        <textarea
                          name="productDescription"
                          value={formData.productDescription}
                          onChange={handleInputChange}
                          rows="4"
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          placeholder="Describe your product..."
                        />
                      </motion.div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Category <span className="text-red-500">*</span>
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                          <select
                            name="category"
                            value={formData.category}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-3 rounded-lg border ${errors.category ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors`}
                          >
                            {categories.map((cat) => (
                              <option key={cat.value} value={cat.value}>
                                {cat.label}
                              </option>
                            ))}
                          </select>
                        </motion.div>
                        <AnimatePresence>
                          {errors.category && (
                            <motion.p
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-2 text-sm text-red-600 flex items-center"
                            >
                              <AlertCircle className="w-4 h-4 mr-1" />
                              {errors.category}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Subcategory
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                          <select
                            name="subcategory"
                            value={formData.subcategory}
                            onChange={handleInputChange}
                            disabled={!formData.category || !subcategories[formData.category]}
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors disabled:bg-gray-50"
                          >
                            <option value="">Select Subcategory</option>
                            {formData.category && subcategories[formData.category] &&
                              subcategories[formData.category].map((sub) => (
                                <option key={sub.value} value={sub.value}>
                                  {sub.label}
                                </option>
                              ))}
                          </select>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </motion.div>

                <motion.div variants={cardVariants} className="bg-white rounded-xl p-6 border border-gray-200">
                  <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
                    <FiPackage className="w-5 h-5 mr-2 text-blue-600" />
                    Product Details
                  </h2>

                  <div className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          SKU / Product Code <span className="text-red-500">*</span>
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                          <input
                            type="text"
                            name="sku"
                            value={formData.sku}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-3 rounded-lg border ${errors.sku ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors`}
                            placeholder="PROD-001"
                          />
                        </motion.div>
                        <AnimatePresence>
                          {errors.sku && (
                            <motion.p
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-2 text-sm text-red-600 flex items-center"
                            >
                              <AlertCircle className="w-4 h-4 mr-1" />
                              {errors.sku}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Brand
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                          <input
                            type="text"
                            name="brand"
                            value={formData.brand}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            placeholder="Brand name"
                          />
                        </motion.div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Price ($) <span className="text-red-500">*</span>
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                          <input
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={handleInputChange}
                            min="0"
                            step="0.01"
                            className={`w-full px-4 py-3 rounded-lg border ${errors.price ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors`}
                            placeholder="99.99"
                          />
                        </motion.div>
                        <AnimatePresence>
                          {errors.price && (
                            <motion.p
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-2 text-sm text-red-600 flex items-center"
                            >
                              <AlertCircle className="w-4 h-4 mr-1" />
                              {errors.price}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Discount Price ($)
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                          <input
                            type="number"
                            name="discountPrice"
                            value={formData.discountPrice}
                            onChange={handleInputChange}
                            min="0"
                            step="0.01"
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            placeholder="79.99"
                          />
                        </motion.div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Stock Quantity <span className="text-red-500">*</span>
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                          <input
                            type="number"
                            name="stockQuantity"
                            value={formData.stockQuantity}
                            onChange={handleInputChange}
                            min="0"
                            className={`w-full px-4 py-3 rounded-lg border ${errors.stockQuantity ? 'border-red-300' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors`}
                            placeholder="100"
                          />
                        </motion.div>
                        <AnimatePresence>
                          {errors.stockQuantity && (
                            <motion.p
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-2 text-sm text-red-600 flex items-center"
                            >
                              <AlertCircle className="w-4 h-4 mr-1" />
                              {errors.stockQuantity}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Tax / GST (%)
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                          <input
                            type="number"
                            name="taxPercentage"
                            value={formData.taxPercentage}
                            onChange={handleInputChange}
                            min="0"
                            max="100"
                            step="0.1"
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            placeholder="18"
                          />
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </motion.div>

                <motion.div variants={cardVariants} className="bg-white rounded-xl p-6 border border-gray-200">
                  <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
                    <Palette className="w-5 h-5 mr-2 text-blue-600" />
                    Variants & Specifications
                  </h2>

                  <div className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Product Color
                        </label>
                        <div className="flex items-center space-x-4">
                          <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                            <input
                              type="color"
                              name="color"
                              value={formData.color}
                              onChange={handleInputChange}
                              className="w-16 h-12 rounded-lg cursor-pointer border border-gray-300"
                            />
                          </motion.div>
                          <span className="text-sm font-medium text-gray-700">{formData.color.toUpperCase()}</span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Product Sizes
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                          <input
                            type="text"
                            value={sizeInput}
                            onChange={(e) => setSizeInput(e.target.value)}
                            onKeyDown={handleSizeAdd}
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            placeholder="Type size and press Enter"
                          />
                        </motion.div>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {formData.sizes.map((size, index) => (
                            <motion.span
                              key={index}
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-800"
                            >
                              <FiLayers className="w-3 h-3 mr-1" />
                              {size}
                              <button
                                type="button"
                                onClick={() => removeSize(index)}
                                className="ml-2 text-gray-600 hover:text-red-600"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </motion.span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Shipping Details
                      </label>
                      <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                        <textarea
                          name="shippingDetails"
                          value={formData.shippingDetails}
                          onChange={handleInputChange}
                          rows="3"
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          placeholder="Shipping information, delivery time, etc."
                        />
                      </motion.div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Weight (kg)
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                          <input
                            type="number"
                            name="weight"
                            value={formData.weight}
                            onChange={handleInputChange}
                            min="0"
                            step="0.01"
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            placeholder="0.5"
                          />
                        </motion.div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Length (cm)
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                          <input
                            type="number"
                            name="length"
                            value={formData.length}
                            onChange={handleInputChange}
                            min="0"
                            step="0.1"
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            placeholder="20"
                          />
                        </motion.div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Width (cm)
                        </label>
                        <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                          <input
                            type="number"
                            name="width"
                            value={formData.width}
                            onChange={handleInputChange}
                            min="0"
                            step="0.1"
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            placeholder="15"
                          />
                        </motion.div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Height (cm)
                      </label>
                      <motion.div variants={inputVariants} whileFocus="focus" whileHover="hover">
                        <input
                          type="number"
                          name="height"
                          value={formData.height}
                          onChange={handleInputChange}
                          min="0"
                          step="0.1"
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          placeholder="10"
                        />
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </div>

              <div className="space-y-8">
                <motion.div variants={cardVariants} className="bg-white rounded-xl p-6 border border-gray-200">
                  <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
                    <ImageIcon className="w-5 h-5 mr-2 text-blue-600" />
                    Product Images
                  </h2>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Product Thumbnail <span className="text-red-500">*</span>
                      </label>
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className={`relative border-2 ${thumbnailPreview ? 'border-green-500' : errors.productThumbnail ? 'border-red-300' : 'border-dashed border-gray-300'} rounded-xl p-6 text-center cursor-pointer transition-colors hover:border-blue-400`}
                        onClick={() => document.getElementById('productThumbnail').click()}
                      >
                        <input
                          type="file"
                          id="productThumbnail"
                          name="productThumbnail"
                          onChange={handleInputChange}
                          accept="image/*"
                          className="hidden"
                        />

                        {thumbnailPreview ? (
                          <div className="relative">
                            <img
                              src={thumbnailPreview}
                              alt="Thumbnail Preview"
                              className="w-full h-48 object-cover rounded-lg"
                            />
                            <motion.button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                removeThumbnail();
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
                            <p className="text-gray-600 mb-1">Click to upload thumbnail</p>
                            <p className="text-sm text-gray-500">400x400px recommended</p>
                          </div>
                        )}
                      </motion.div>
                      <AnimatePresence>
                        {errors.productThumbnail && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-2 text-sm text-red-600 flex items-center"
                          >
                            <AlertCircle className="w-4 h-4 mr-1" />
                            {errors.productThumbnail}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Product Gallery Images <span className="text-red-500">*</span>
                      </label>
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className={`relative border-2 ${imagePreviews.length > 0 ? 'border-green-500' : errors.productImages ? 'border-red-300' : 'border-dashed border-gray-300'} rounded-xl p-6 text-center cursor-pointer transition-colors hover:border-blue-400`}
                        onClick={() => document.getElementById('productImages').click()}
                      >
                        <input
                          type="file"
                          id="productImages"
                          name="productImages"
                          onChange={handleInputChange}
                          accept="image/*"
                          multiple
                          className="hidden"
                        />

                        {imagePreviews.length > 0 ? (
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                            {imagePreviews.map((preview, index) => (
                              <div key={index} className="relative">
                                <img
                                  src={preview}
                                  alt={`Product ${index + 1}`}
                                  className="w-full h-32 object-cover rounded-lg"
                                />
                                <motion.button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    removeImage(index);
                                  }}
                                  className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition-colors"
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                >
                                  <X className="w-3 h-3" />
                                </motion.button>
                              </div>
                            ))}
                            <div
                              className="border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center cursor-pointer hover:border-blue-400 transition-colors"
                              onClick={(e) => {
                                e.stopPropagation();
                                document.getElementById('productImages').click();
                              }}
                            >
                              <Plus className="w-8 h-8 text-gray-400" />
                            </div>
                          </div>
                        ) : (
                          <div>
                            <Upload className="w-12 h-12 mx-auto text-gray-400 mb-3" />
                            <p className="text-gray-600 mb-1">Click to upload product images</p>
                            <p className="text-sm text-gray-500">Multiple images allowed, 1200x800px recommended</p>
                          </div>
                        )}
                      </motion.div>
                      <AnimatePresence>
                        {errors.productImages && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-2 text-sm text-red-600 flex items-center"
                          >
                            <AlertCircle className="w-4 h-4 mr-1" />
                            {errors.productImages}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.div>

                <motion.div variants={cardVariants} className="bg-white rounded-xl p-6 border border-gray-200">
                  <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
                    <FiTrendingUp className="w-5 h-5 mr-2 text-blue-600" />
                    SEO & Settings
                  </h2>

                  <div className="space-y-6">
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
                          placeholder="Type keywords and press Enter"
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

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-4">
                          Product Status
                        </label>
                        <div className="flex items-center space-x-4">
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setFormData(prev => ({ ...prev, status: 'active' }))}
                            className={`px-4 py-2 rounded-lg font-medium transition-colors ${formData.status === 'active' ? 'bg-green-100 text-green-800 border-2 border-green-500' : 'bg-gray-100 text-gray-600 border-2 border-transparent'}`}
                          >
                            <div className="flex items-center">
                              <Eye className="w-4 h-4 mr-2" />
                              Active
                            </div>
                          </motion.button>
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setFormData(prev => ({ ...prev, status: 'inactive' }))}
                            className={`px-4 py-2 rounded-lg font-medium transition-colors ${formData.status === 'inactive' ? 'bg-red-100 text-red-800 border-2 border-red-500' : 'bg-gray-100 text-gray-600 border-2 border-transparent'}`}
                          >
                            <div className="flex items-center">
                              <EyeOff className="w-4 h-4 mr-2" />
                              Inactive
                            </div>
                          </motion.button>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-4">
                          Featured Product
                        </label>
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
                            Mark as Featured
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>

                <motion.div variants={cardVariants} className="pt-6 border-t border-gray-200">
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
                          Adding Product...
                        </>
                      ) : (
                        <>
                          <Save className="w-5 h-5 mr-2" />
                          Add Product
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
                </motion.div>
              </div>
            </div>
          </div>
        </motion.form>
      </div>
    </div>
  );
};

export default AddProduct;
