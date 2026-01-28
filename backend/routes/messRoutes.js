const express = require('express');
const router = express.Router();
const Mess = require('../models/Mess');

// GET menu
router.get('/', async (req, res) => {
    try {
        const menu = await Mess.find();
        res.json(menu);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
});

// POST new menu item
router.post('/', async (req, res) => {
    try {
        const newItem = new Mess(req.body);
        const savedItem = await newItem.save();
        res.status(201).json(savedItem);
    } catch (error) {
        console.error(error);
        res.status(400).json({ message: error.message });
    }
});

// UPDATE menu item
router.put('/:id', async (req, res) => {
    try {
        const updatedItem = await Mess.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedItem);
    } catch (error) {
        console.error(error);
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;
