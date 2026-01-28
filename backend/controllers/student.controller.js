const Student = require('../models/Student');
const User = require('../models/User');
const Room = require('../models/Room');
const Fee = require('../models/Fee');
const Mess = require('../models/Mess');
const Complaint = require('../models/Complaint');

exports.getProfile = async (req, res) => {
    try {
        // Find user first
        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Find student by email
        const student = await Student.findOne({ email: user.email })
            .populate('room', 'roomNumber capacity floor building');

        if (!student) {
            return res.status(404).json({ message: 'Student profile not found' });
        }

        res.json({
            _id: student._id,
            name: student.name,
            email: student.email,
            phone: student.phone,
            batch: student.year,
            department: student.course,
            rollNumber: student.rollNumber,
            guardianName: student.guardianName,
            guardianPhone: student.guardianPhone,
            address: student.address,
            room: student.room,
            roomNumber: student.room ? student.room.roomNumber : 'Unassigned',
            messPlan: student.messPlan,
            totalFees: student.totalFees,
            pendingFees: student.pendingFees,
            feesPaidAmount: student.feesPaidAmount,
            feesPaid: student.feesPaid
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error fetching profile' });
    }
};

exports.updateProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        const student = await Student.findOne({ email: user.email });
        
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        const { phone, address, guardianName, guardianPhone } = req.body;
        
        if (phone) student.phone = phone;
        if (address) student.address = address;
        if (guardianName) student.guardianName = guardianName;
        if (guardianPhone) student.guardianPhone = guardianPhone;
        
        await student.save();
        
        res.json({ message: 'Profile updated successfully', student });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error updating profile' });
    }
};

exports.getFees = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        const student = await Student.findOne({ email: user.email });
        
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        const fees = await Fee.find({ studentId: student._id });
        
        res.json(fees || []);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching fees' });
    }
};

exports.getComplaints = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        const student = await Student.findOne({ email: user.email });
        
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        const complaints = await Complaint.find({ student: student._id }).sort({ date: -1 });
        
        res.json(complaints || []);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching complaints' });
    }
};

exports.createComplaint = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        const student = await Student.findOne({ email: user.email });
        
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        const { title, description } = req.body;
        
        if (!title || !description) {
            return res.status(400).json({ message: 'Title and description required' });
        }

        const complaint = new Complaint({
            student: student._id,
            title,
            description,
            status: 'Pending'
        });

        await complaint.save();
        res.status(201).json(complaint);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error creating complaint' });
    }
};
