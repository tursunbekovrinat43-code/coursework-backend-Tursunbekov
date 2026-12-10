const express = require('express');
const router = express.Router();

// GET /api/portfolio/skills?category=backend
router.get('/skills', (req, res) => {
    const { category } = req.query;
    res.json({
        filter: category || 'all',
        skills: ['Node.js', 'Express', 'SQL']
    });
});

// GET /api/portfolio/projects/5
router.get('/projects/:id', (req, res) => {
    const projectId = req.params.id;
    res.json({ id: projectId, name: 'Учебный проект' });
});

router.get('/about', (req, res) => {
    res.json({
        fullName: 'Турсунбеков Ринат Уланович',
        specialty: 'Backend-разработчик',
        contacts: {
            phone: '0508002157', 
            email: 'tursunbekovrinat43@gmail.com',
            telegram: '@CNATFG'
        }
    });
});

module.exports = router;