const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {

        name: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            trim: true,
            unique: true
        },
        password: {
            type: String,
            trim: true,
        },
        number: {
            type: Number,
            trim: true,
        },
        otp: {
            type: Number,
            trim: true,
        },
        role: {
            type: String,
            default: 'user'
        },
        refreshToken: {
            type: String,
            trim: true,
        },
        isVerified: {
            type: Boolean,
            default: false
        },
        active: {
            type: Boolean,
            default: true
        }

    },
    {
        timestamps: true,
        versionKey: false,
    }
);

const Users = mongoose.model('users', userSchema);

module.exports = Users