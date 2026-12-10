const express = require('express');
const axios = require('axios');
const router = express.Router();
const https = require('https');
const agent = new https.Agent({ family: 4 });
const { verifyToken, requireRole } = require('../middlewares/authMiddleware'); 

const projectController = require('../controllers/projectController');
const Project = require('../models/Project'); // Модель Mongoose
const upload = require('../middlewares/upload');

// REST API
router.get('/', projectController.getProjects);
router.post('/', verifyToken, requireRole('admin'), projectController.createProject);
router.patch('/:id', projectController.updateProject); // Маршрут для обновления
// Удаление защищено: сначала проверяем токен, потом роль админа
router.delete('/:id', verifyToken, requireRole('admin'), projectController.deleteProject);

// Твой маршрут с GitHub
router.get('/github/:username', async (req, res) => {
    try {
        const { username } = req.params;
        
        // Передаем agent и timeout (чтобы не висело вечно, а упало через 5 сек, если что)
        const response = await axios.get(`https://api.github.com/users/${username}/repos`, { 
            httpsAgent: agent,
            timeout: 5000 
        });
        
        const repos = response.data.map(repo => ({
            name: repo.name, 
            url: repo.html_url, 
            language: repo.language, 
            stars: repo.stargazers_count
        }));
        res.json(repos);
    } catch (error) {
        console.error("Ошибка GitHub:", error.message); // Выведем ошибку в консоль
        res.status(502).json({ error: 'Ошибка при обращении к GitHub API' });
    }
});

// --- ЛР6: SSR страница ---
router.get('/portfolio-page', async (req, res) => {
    // Теперь берем данные ИЗ БАЗЫ ДАННЫХ
    const projects = await Project.find().sort({ createdAt: -1 });
    res.render('portfolio', { projects });
});

router.get('/', projectController.getProjects);

// --- ЛР6: Форма добавления ---
router.post('/add-page', upload.single('screenshot'), async (req, res) => {
    const { title, description } = req.body;
    const imageUrl = req.file ? '/uploads/' + req.file.filename : null;

    // Сохраняем прямо в MongoDB
    await Project.create({
        title,
        description,
        image: imageUrl // (Mongoose проигнорирует это поле, если его нет в схеме, 
                        // но лучше добавить его в схему Project.js, если нужна картинка)
    });

    res.redirect('/api/projects/portfolio-page'); 
});

module.exports = router;