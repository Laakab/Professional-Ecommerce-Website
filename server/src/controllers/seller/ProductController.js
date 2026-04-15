const StoreProduct = require("../../models/StoreProduct");
const StoreProfile = require("../../models/StoreProfile");

// @desc    Create new product
// @route   POST /api/seller/products
const createProduct = async (req, res) => {
    try {
        const { sellerId, storeId } = req.body;

        if (!sellerId || !storeId) {
            return res.status(400).json({ message: "Seller ID and Store ID are required" });
        }

        let productData = { ...req.body };

        // Handle File Uploads
        if (req.files) {
            if (req.files.thumbnail) {
                // Construct URL: http://localhost:5000/uploads/filename
                // Or just /uploads/filename if serving static from same domain
                productData.thumbnail = `/uploads/${req.files.thumbnail[0].filename}`;
            }
            if (req.files.images) {
                productData.images = req.files.images.map(file => `/uploads/${file.filename}`);
            }
        }

        // Parse complex fields if they come as strings (FormData limitations)
        if (typeof productData.sizes === 'string') {
            try { productData.sizes = JSON.parse(productData.sizes); } catch (e) { }
        }
        if (typeof productData.seoKeywords === 'string') {
            try { productData.seoKeywords = JSON.parse(productData.seoKeywords); } catch (e) { }
        }
        if (typeof productData.dimensions === 'string') {
            try { productData.dimensions = JSON.parse(productData.dimensions); } catch (e) { }
        }

        const product = await StoreProduct.create(productData);
        res.status(201).json(product);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get all products (filtered by seller/store if provided)
// @route   GET /api/seller/products
const getProducts = async (req, res) => {
    try {
        const { sellerId, storeId } = req.query;
        let query = {};

        if (sellerId) query.sellerId = sellerId;
        if (storeId) query.storeId = storeId;

        const products = await StoreProduct.find(query);
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single product
// @route   GET /api/seller/products/:id
const getProductById = async (req, res) => {
    try {
        const product = await StoreProduct.findById(req.params.id).lean();
        if (product) {
            const sellerProfile = await StoreProfile.findOne({ sellerId: product.sellerId });
            res.json({ ...product, sellerProfile });
        } else {
            res.status(404).json({ message: "Product not found" });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update product
// @route   PUT /api/seller/products/:id
const updateProduct = async (req, res) => {
    try {
        let productData = { ...req.body };

        // Handle File Uploads
        if (req.files) {
            if (req.files.thumbnail) {
                productData.thumbnail = `/uploads/${req.files.thumbnail[0].filename}`;
            }
            if (req.files.images) {
                // Determine if we are appending or replacing. For now, let's assume replacing if provided?
                // Or maybe the user sends mixed content. 
                // Simplify: if new images uploaded, replace. 
                productData.images = req.files.images.map(file => `/uploads/${file.filename}`);
            }
        }

        // Parse complex fields
        if (typeof productData.sizes === 'string') {
            try { productData.sizes = JSON.parse(productData.sizes); } catch (e) { }
        }
        if (typeof productData.seoKeywords === 'string') {
            try { productData.seoKeywords = JSON.parse(productData.seoKeywords); } catch (e) { }
        }
        if (typeof productData.dimensions === 'string') {
            try { productData.dimensions = JSON.parse(productData.dimensions); } catch (e) { }
        }

        const product = await StoreProduct.findByIdAndUpdate(req.params.id, productData, { new: true });
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ message: "Product not found" });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete product
// @route   DELETE /api/seller/products/:id
const deleteProduct = async (req, res) => {
    try {
        const product = await StoreProduct.findByIdAndDelete(req.params.id);
        if (product) {
            res.json({ message: "Product deleted" });
        } else {
            res.status(404).json({ message: "Product not found" });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct,
};
