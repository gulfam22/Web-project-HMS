const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    rollNumber: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    phone: {
        type: String,
        required: true
    },
    guardianName: String,
    guardianPhone: String,
    address: String,
    course: String,
    year: String,

    // Hostel Details
    room: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Room'
    },
    messPlan: {
        type: String,
        enum: ['None', 'Basic', 'Standard', 'Premium'],
        default: 'None'
    },

    // Fee Details
    totalFees: {
        type: Number,
        default: 0
    },
    pendingFees: {
        type: Number,
        default: 0
    },
    feesPaidAmount: {
        type: Number,
        default: 0
    },
    feesPaid: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
