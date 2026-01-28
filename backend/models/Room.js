const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
    roomNumber: {
        type: String,
        required: true,
        unique: true
    },
    capacity: {
        type: Number,
        required: true
    },
    occupants: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Student'
    }],
    rentPerMonth: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ['Available', 'Occupied', 'Maintenance'],
        default: 'Available'
    },
    type: {
        type: String,
        enum: ['Single', 'Double', 'Triple'],
        default: 'Double'
    },
    description: String
}, { timestamps: true });

module.exports = mongoose.model('Room', roomSchema);
