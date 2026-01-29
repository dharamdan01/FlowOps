const mongoose = require('mongoose');

const tasksSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    status: {
        type: String,
        default: "pending",

    },
    user: {
        type: String,
    }
},
{timestamps: true},
);

const task = mongoose.model('task', tasksSchema);
module.exports = task;
// export default task;