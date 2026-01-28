const mongoose = require('mongoose');

const staffSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['Warden', 'Cook', 'Cleaner', 'Security', 'Manager'],
        required: true
    },
    contact: {
        type: String,
        required: true
    },
    email: String,
    salary: {
        type: Number,
        required: true
    },
    shift: {
        type: String,
        enum: ['Morning', 'Evening', 'Night', 'Full'],
        default: 'Full'
    },
    joiningDate: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

module.exports = mongoose.model('Staff', staffSchema);
