const mongoose = require('mongoose');

const feeSchema = new mongoose.Schema({
    studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Student',
        required: true
    },
    studentName: String,
    rollNumber: String,
    month: {
        type: String,
        required: true
    },
    year: {
        type: Number,
        required: true
    },
    roomRent: {
        type: Number,
        default: 0
    },
    messCharges: {
        type: Number,
        default: 0
    },
    totalAmount: {
        type: Number,
        required: true
    },
    paidAmount: {
        type: Number,
        required: true
    },
    pendingAmount: {
        type: Number,
        default: 0
    },
    status: {
        type: String,
        enum: ['Paid', 'Partial', 'Pending'],
        default: 'Pending'
    },
    paymentMethod: {
        type: String,
        enum: ['Cash', 'Online', 'UPI'],
        default: 'Cash'
    },
    paymentDate: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

module.exports = mongoose.model('Fee', feeSchema);
