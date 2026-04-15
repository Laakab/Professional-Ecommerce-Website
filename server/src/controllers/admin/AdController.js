const Ad = require("../../models/Ad");

const createAd = async (req, res) => {
    try {
        const { sellerId, storeId, ...adData } = req.body;

        const ad = await Ad.create({
            ...adData,
            sellerId,
            storeId
        });

        res.status(201).json(ad);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getAds = async (req, res) => {
    try {
        const { sellerId, storeId } = req.query;
        let query = {};

        if (sellerId) query.sellerId = sellerId;
        if (storeId) query.storeId = storeId;

        const ads = await Ad.find(query);
        res.json(ads);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getAdById = async (req, res) => {
    try {
        const ad = await Ad.findById(req.params.id);
        if (ad) res.json(ad);
        else res.status(404).json({ message: "Ad not found" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateAd = async (req, res) => {
    try {
        const ad = await Ad.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (ad) res.json(ad);
        else res.status(404).json({ message: "Ad not found" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteAd = async (req, res) => {
    try {
        const ad = await Ad.findByIdAndDelete(req.params.id);
        if (ad) res.json({ message: "Ad removed" });
        else res.status(404).json({ message: "Ad not found" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createAd, getAds, getAdById, updateAd, deleteAd };
