const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
    title: { 
        type: String, 
        required: [true, 'Название обязательно'], 
        trim: true, 
        minlength: 3 
    },
    description: { 
        type: String, 
        required: true 
    },
    githubUrl: { 
        type: String, 
        match: /^https?:\/\// 
    },
    technologies: { 
        type: [String], 
        default: ['JavaScript'] 
    },
    isFeatured: { 
        type: Boolean, 
        default: false 
    },
    image: {
        type: String
    }
}, { 
    timestamps: true 
});

module.exports = mongoose.model('Project', projectSchema);