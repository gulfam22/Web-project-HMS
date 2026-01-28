const express = require('express');
const router = express.Router();
const Notice = require('../models/Notice');
const auth = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

// GET all notices
router.get('/', auth, async (req, res) => {
    try {
        const notices = await Notice.find().sort({ date: -1 });
        res.json(notices);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// CREATE notice - Admin Only
router.post('/', auth, roleMiddleware(['admin']), async (req, res) => {
    try {
        const { title, message, audience } = req.body;
        const notice = new Notice({
            title,
            message,
            audience,
            postedBy: req.user.id
        });
        const newNotice = await notice.save();
        res.status(201).json(newNotice);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE notice - Admin Only
router.delete('/:id', auth, roleMiddleware(['admin']), async (req, res) => {
    try {
        await Notice.findByIdAndDelete(req.params.id);
        res.json({ message: 'Notice deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
