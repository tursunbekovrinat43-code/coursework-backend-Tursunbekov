// models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    email: { 
        type: String, 
        required: true, 
        unique: true, 
        trim: true,
        lowercase: true
    },
    passwordHash: { 
        type: String, 
        required: true,
        select: false // <-- Важно! Скрывает пароль по умолчанию при поиске
    },
    role: { 
        type: String, 
        default: 'user' 
    }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);