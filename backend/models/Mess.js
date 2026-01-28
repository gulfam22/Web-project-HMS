const mongoose = require('mongoose');

const messSchema = new mongoose.Schema({
    day: {
        type: String,
        enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        required: true,
        unique: true
    },
    breakfast: {
        type: String,
        required: true
    },
    lunch: {
        type: String,
        required: true
    },
    snacks: String,
    dinner: {
        type: String,
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Mess', messSchema);
