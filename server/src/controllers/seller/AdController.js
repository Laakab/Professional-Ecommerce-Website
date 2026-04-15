const StoreAd = require("../../models/StoreAd");

// @desc    Create new ad
// @route   POST /api/seller/ads
const createAd = async (req, res) => {
    try {
        const { sellerId, storeId } = req.body;

        if (!sellerId || !storeId) {
            return res.status(400).json({ message: "Seller ID and Store ID are required" });
        }

        let adData = { ...req.body };

        if (req.files) {
            if (req.files.image) {
                adData.image = `/uploads/${req.files.image[0].filename}`;
            }
            if (req.files.bannerImage) {
                adData.bannerImage = `/uploads/${req.files.bannerImage[0].filename}`;
            }
        }

        ['targetProducts', 'targetCategories'].forEach(field => {
            if (typeof adData[field] === 'string') {
                try { adData[field] = JSON.parse(adData[field]); } catch (e) { }
            }
        });

        const ad = new StoreAd(adData);
        const savedAd = await ad.save();
        res.status(201).json(savedAd);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get all ads
// @route   GET /api/seller/ads
const getAds = async (req, res) => {
    try {
        const { sellerId, storeId } = req.query;
        let query = {};

        if (sellerId) query.sellerId = sellerId;
        if (storeId) query.storeId = storeId;

        const ads = await StoreAd.find(query);
        res.json(ads);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single ad
// @route   GET /api/seller/ads/:id
const getAdById = async (req, res) => {
    try {
        const ad = await StoreAd.findById(req.params.id);
        if (ad) {
            res.json(ad);
        } else {
            res.status(404).json({ message: "Ad not found" });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update ad
// @route   PUT /api/seller/ads/:id
const updateAd = async (req, res) => {
    try {
        let adData = { ...req.body };

        if (req.files) {
            if (req.files.image) {
                adData.image = `/uploads/${req.files.image[0].filename}`;
            }
            if (req.files.bannerImage) {
                adData.bannerImage = `/uploads/${req.files.bannerImage[0].filename}`;
            }
        }

        ['targetProducts', 'targetCategories'].forEach(field => {
            if (typeof adData[field] === 'string') {
                try { adData[field] = JSON.parse(adData[field]); } catch (e) { }
            }
        });

        const ad = await StoreAd.findByIdAndUpdate(req.params.id, adData, { new: true });
        if (ad) {
            res.json(ad);
        } else {
            res.status(404).json({ message: "Ad not found" });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const deleteAd = async (req, res) => {
    try {
        const ad = await StoreAd.findByIdAndDelete(req.params.id);
        if (!ad) return res.status(404).json({ message: 'Ad not found' });
        res.json({ message: 'Ad deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createAd,
    getAds,
    getAdById,
    updateAd,
    deleteAd
};
