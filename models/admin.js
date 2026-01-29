const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
        },
    role:{
        type: String,
        required: true,
        default: "ADMIN"
    },
});

const ADMIN = mongoose.model('admin', adminSchema);
module.exports = ADMIN;