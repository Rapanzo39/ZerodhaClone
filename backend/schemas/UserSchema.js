const { Schema } = require("mongoose");

const UserSchema = new Schema({
    fullname: {
        type: String,
        required: true,
        trim: true,
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },

    password: {
        type: String,
        required: true,
    },

    availableMargin: {
        type: Number,
        default: 100000,
    },

    usedMargin: {
        type: Number,
        default: 0,
    },

    openingBalance: {
        type: Number,
        default: 100000,
    },
}, { timestamps: true });

module.exports = { UserSchema };