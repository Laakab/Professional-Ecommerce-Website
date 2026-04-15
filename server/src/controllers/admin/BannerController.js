const Banner = require("../../models/Banner");

const createBanner = async (req, res) => {
    try {
        const banner = await Banner.create(req.body);
        res.status(201).json(banner);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getBanners = async (req, res) => {
    try {
        const banners = await Banner.find({});
        res.json(banners);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getBannerById = async (req, res) => {
    try {
        const banner = await Banner.findById(req.params.id);
        if (banner) res.json(banner);
        else res.status(404).json({ message: "Banner not found" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateBanner = async (req, res) => {
    try {
        const banner = await Banner.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (banner) res.json(banner);
        else res.status(404).json({ message: "Banner not found" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteBanner = async (req, res) => {
    try {
        const banner = await Banner.findByIdAndDelete(req.params.id);
        if (banner) res.json({ message: "Banner removed" });
        else res.status(404).json({ message: "Banner not found" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createBanner, getBanners, getBannerById, updateBanner, deleteBanner };
