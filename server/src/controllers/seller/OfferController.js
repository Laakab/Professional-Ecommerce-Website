const StoreOffer = require("../../models/StoreOffer");

// @desc    Create new offer
// @route   POST /api/seller/offers
const createOffer = async (req, res) => {
    try {
        const { sellerId, storeId } = req.body;

        if (!sellerId || !storeId) {
            return res.status(400).json({ message: "Seller ID and Store ID are required" });
        }

        let offerData = { ...req.body };

        if (req.files) {
            if (req.files.image) {
                offerData.image = `/uploads/${req.files.image[0].filename}`;
            }
            if (req.files.banner) {
                offerData.banner = `/uploads/${req.files.banner[0].filename}`;
            }
        }

        ['applicableProducts', 'applicableCategories', 'userRestrictions'].forEach(field => {
            if (typeof offerData[field] === 'string') {
                try { offerData[field] = JSON.parse(offerData[field]); } catch (e) { }
            }
        });

        const offer = new StoreOffer(offerData);
        const savedOffer = await offer.save();
        res.status(201).json(savedOffer);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get all offers
// @route   GET /api/seller/offers
const getOffers = async (req, res) => {
    try {
        const { sellerId, storeId } = req.query;
        let query = {};

        if (sellerId) query.sellerId = sellerId;
        if (storeId) query.storeId = storeId;

        const offers = await StoreOffer.find(query);
        res.json(offers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single offer
// @route   GET /api/seller/offers/:id
const getOfferById = async (req, res) => {
    try {
        const offer = await StoreOffer.findById(req.params.id);
        if (offer) {
            res.json(offer);
        } else {
            res.status(404).json({ message: "Offer not found" });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update offer
// @route   PUT /api/seller/offers/:id
const updateOffer = async (req, res) => {
    try {
        let offerData = { ...req.body };

        if (req.files) {
            if (req.files.image) {
                offerData.image = `/uploads/${req.files.image[0].filename}`;
            }
            if (req.files.banner) {
                offerData.banner = `/uploads/${req.files.banner[0].filename}`;
            }
        }

        ['applicableProducts', 'applicableCategories', 'userRestrictions'].forEach(field => {
            if (typeof offerData[field] === 'string') {
                try { offerData[field] = JSON.parse(offerData[field]); } catch (e) { }
            }
        });

        const offer = await StoreOffer.findByIdAndUpdate(req.params.id, offerData, { new: true });
        if (offer) {
            res.json(offer);
        } else {
            res.status(404).json({ message: "Offer not found" });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const deleteOffer = async (req, res) => {
    try {
        const offer = await StoreOffer.findByIdAndDelete(req.params.id);
        if (!offer) return res.status(404).json({ message: 'Offer not found' });
        res.json({ message: 'Offer deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createOffer,
    getOffers,
    getOfferById,
    updateOffer,
    deleteOffer
};
