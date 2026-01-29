const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
        unique: true,
        },
    role:{
        type: String,
        required: true,
        default: "NORMAL"
    },
    usertasks: [{_id: mongoose.Schema.Types.ObjectId, title: String, description: String, status: String}],
    taskAdded: {
        type: Boolean,
    },
    taskUpdated: {
        type: Boolean,
    },
    loginTime: {
        type: String,
    },
    loginHistory: {
        type: [String],
    },
    },
    {timestamps: true}
);

const User = mongoose.model('user', userSchema);

module.exports = User;