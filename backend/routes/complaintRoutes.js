const express = require('express');
const router = express.Router();
const Complaint = require('../models/Complaint');
const auth = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

// Get all complaints (Admin) or My Complaints (Student)
router.get('/', auth, async (req, res) => {
    try {
        if (req.user.role === 'admin') {
            const complaints = await Complaint.find()
                .populate('student', 'name room rollNumber')
                .sort({ date: -1 });
            res.json(complaints);
        } else {
            const complaints = await Complaint.find({ student: req.user.id })
                .sort({ date: -1 });
            res.json(complaints);
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create Complaint (Student)
router.post('/', auth, roleMiddleware(['student']), async (req, res) => {
    try {
        const { title, description } = req.body;
        const complaint = new Complaint({
            student: req.user.id,
            title,
            description
        });
        const newComplaint = await complaint.save();
        res.status(201).json(newComplaint);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Update Complaint Status (Admin)
router.patch('/:id', auth, roleMiddleware(['admin']), async (req, res) => {
    try {
        const { status } = req.body;
        const complaint = await Complaint.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );
        res.json(complaint);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;
