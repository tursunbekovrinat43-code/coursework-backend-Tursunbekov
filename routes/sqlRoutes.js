// routes/sqlRoutes.js
const express = require('express');
const router = express.Router();
const { pool, createSqlProject } = require('../config/mysqlPool');

// GET: Получить все проекты из MySQL
router.get('/', async (req, res, next) => {
    try {
        // Если есть query-параметр ?category=Web, фильтруем
        const { category } = req.query;
        
        if (category) {
            // БЕЗОПАСНЫЙ параметризованный запрос (защита от SQL-инъекций)
            const [rows] = await pool.execute('SELECT * FROM projects WHERE category = ?', [category]);
            return res.json(rows);
        }

        // Если фильтра нет — отдаем все
        const [rows] = await pool.execute('SELECT * FROM projects');
        res.json(rows);
    } catch (err) {
        next(err);
    }
});

// POST: Создать проект в MySQL
router.post('/', async (req, res, next) => {
    try {
        const { title, category, repoUrl } = req.body;
        
        if (!title || !category) {
            return res.status(400).json({ error: 'Поля title и category обязательны' });
        }

        const created = await createSqlProject(title, category, repoUrl || null);
        res.status(201).json({ success: true, data: created });
    } catch (err) {
        next(err);
    }
});

module.exports = router;