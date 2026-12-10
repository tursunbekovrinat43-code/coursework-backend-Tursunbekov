// controllers/projectController.js
const Project = require('../models/Project'); // Подключаем новую модель

// Получить все проекты
exports.getProjects = async (req, res, next) => {
    try {
        // Ищем в базе и сортируем: от новых к старым
        const data = await Project.find().sort({ createdAt: -1 });
        res.json({ success: true, count: data.length, data });
    } catch (err) {
        next(err);
    }
};

// Создать проект
exports.createProject = async (req, res, next) => {
    try {
        // Mongoose сам проверит данные по схеме (title обязателен и т.д.)
        const created = await Project.create(req.body);
        res.status(201).json({ success: true, data: created });
    } catch (err) {
        next(err);
    }
};

// Обновить проект (Задание 2 из методички)
exports.updateProject = async (req, res, next) => {
    try {
        // new: true — вернуть НОВУЮ версию документа, а не старую
        // runValidators: true — проверить обновленные данные по схеме
        const updated = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!updated) return res.status(404).json({ error: 'Проект не найден' });
        res.json({ success: true, data: updated });
    } catch (err) {
        next(err);
    }
};

// Удалить проект (только для админа)
exports.deleteProject = async (req, res, next) => {
    try {
        // Ищем проект по ID и сразу удаляем
        const deleted = await Project.findByIdAndDelete(req.params.id);
        
        if (!deleted) {
            return res.status(404).json({ error: 'Проект не найден' });
        }
        
        res.json({ success: true, message: 'Проект удален' });
    } catch (err) {
        next(err);
    }
};