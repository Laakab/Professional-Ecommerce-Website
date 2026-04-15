const Offer = require("../../models/Offer");

const createOffer = async (req, res) => {
    try {
        const offer = await Offer.create(req.body);
        res.status(201).json(offer);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getOffers = async (req, res) => {
    try {
        const offers = await Offer.find({});
        res.json(offers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getOfferById = async (req, res) => {
    try {
        const offer = await Offer.findById(req.params.id);
        if (offer) res.json(offer);
        else res.status(404).json({ message: "Offer not found" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateOffer = async (req, res) => {
    try {
        const offer = await Offer.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (offer) res.json(offer);
        else res.status(404).json({ message: "Offer not found" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteOffer = async (req, res) => {
    try {
        const offer = await Offer.findByIdAndDelete(req.params.id);
        if (offer) res.json({ message: "Offer removed" });
        else res.status(404).json({ message: "Offer not found" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createOffer, getOffers, getOfferById, updateOffer, deleteOffer };
