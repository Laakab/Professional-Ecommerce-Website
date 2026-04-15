const Carousel = require("../../models/Carousel");

const createCarousel = async (req, res) => {
    try {
        const carousel = await Carousel.create(req.body);
        res.status(201).json(carousel);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getCarousels = async (req, res) => {
    try {
        const carousels = await Carousel.find({});
        res.json(carousels);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getCarouselById = async (req, res) => {
    try {
        const carousel = await Carousel.findById(req.params.id);
        if (carousel) res.json(carousel);
        else res.status(404).json({ message: "Carousel not found" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateCarousel = async (req, res) => {
    try {
        const carousel = await Carousel.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (carousel) res.json(carousel);
        else res.status(404).json({ message: "Carousel not found" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteCarousel = async (req, res) => {
    try {
        const carousel = await Carousel.findByIdAndDelete(req.params.id);
        if (carousel) res.json({ message: "Carousel removed" });
        else res.status(404).json({ message: "Carousel not found" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createCarousel, getCarousels, getCarouselById, updateCarousel, deleteCarousel };
