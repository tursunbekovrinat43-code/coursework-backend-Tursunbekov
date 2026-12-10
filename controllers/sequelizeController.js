// controllers/sequelizeController.js
const { sequelize, Category, Project } = require('../models/sequelizeModels');

// 1. Получить проекты ВМЕСТЕ с их категориями
exports.getProjectsWithCategories = async (req, res, next) => {
    try {
        // Синхронизируем модели с БД (создаем таблицы, если их нет)
        await sequelize.sync({ alter: true }); 

        const projects = await Project.findAll({
            // include делает SQL LEFT JOIN и вкладывает категорию в проект
            include: [{ model: Category, attributes: ['id', 'name'] }]
        });
        res.json(projects);
    } catch (err) { 
        next(err); 
    }
};

// 2. Создать категорию
exports.createCategory = async (req, res, next) => {
    try {
        await sequelize.sync();
        const category = await Category.create({ name: req.body.name });
        res.status(201).json(category);
    } catch (err) { 
        next(err); 
    }
};

// 3. Создать проект (с привязкой к категории)
exports.createProject = async (req, res, next) => {
    try {
        await sequelize.sync();
        const project = await Project.create({
            title: req.body.title,
            description: req.body.description,
            budget: req.body.budget,
            categoryId: req.body.categoryId // Внешний ключ
        });
        res.status(201).json(project);
    } catch (err) { 
        next(err); 
    }
};