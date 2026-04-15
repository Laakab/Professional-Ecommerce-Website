const StoreEvent = require("../../models/StoreEvent");

// @desc    Create new event
// @route   POST /api/seller/events
const createEvent = async (req, res) => {
    try {
        const { sellerId, storeId } = req.body;

        if (!sellerId || !storeId) {
            return res.status(400).json({ message: "Seller ID and Store ID are required" });
        }

        let eventData = { ...req.body };

        if (req.file) {
            eventData.image = `/uploads/${req.file.filename}`;
        }

        if (typeof eventData.tags === 'string') {
            try { eventData.tags = JSON.parse(eventData.tags); } catch (e) { }
        }

        const event = new StoreEvent(eventData);
        const savedEvent = await event.save();
        res.status(201).json(savedEvent);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get all events
// @route   GET /api/seller/events
const getEvents = async (req, res) => {
    try {
        const { sellerId, storeId } = req.query;
        let query = {};

        if (sellerId) query.sellerId = sellerId;
        if (storeId) query.storeId = storeId;

        const events = await StoreEvent.find(query);
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single event
// @route   GET /api/seller/events/:id
const getEventById = async (req, res) => {
    try {
        const event = await StoreEvent.findById(req.params.id);
        if (event) {
            res.json(event);
        } else {
            res.status(404).json({ message: "Event not found" });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update event
// @route   PUT /api/seller/events/:id
const updateEvent = async (req, res) => {
    try {
        let eventData = { ...req.body };

        if (req.file) {
            eventData.image = `/uploads/${req.file.filename}`;
        }

        if (typeof eventData.tags === 'string') {
            try { eventData.tags = JSON.parse(eventData.tags); } catch (e) { }
        }

        const event = await StoreEvent.findByIdAndUpdate(req.params.id, eventData, { new: true });
        if (event) {
            res.json(event);
        } else {
            res.status(404).json({ message: "Event not found" });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const deleteEvent = async (req, res) => {
    try {
        const event = await StoreEvent.findByIdAndDelete(req.params.id);
        if (!event) return res.status(404).json({ message: 'Event not found' });
        res.json({ message: 'Event deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createEvent,
    getEvents,
    getEventById,
    updateEvent,
    deleteEvent
};
