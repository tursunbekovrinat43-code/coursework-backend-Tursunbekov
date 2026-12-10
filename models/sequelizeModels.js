// models/sequelizeModels.js
const { Sequelize, DataTypes } = require('sequelize');

// Подключаемся к нашей базе portfolio_sql (второй аргумент - user, третий - password)
const sequelize = new Sequelize('portfolio_sql', 'root', '', { 
    host: 'localhost', 
    dialect: 'mysql', 
    logging: false // Отключаем спам SQL-запросами в консоли
});

// Модель Категории
const Category = sequelize.define('Category', {
    name: { 
        type: DataTypes.STRING(100), 
        allowNull: false, 
        unique: true 
    }
});

// Модель Проекта
const Project = sequelize.define('Project', {
    title: { 
        type: DataTypes.STRING(150), 
        allowNull: false 
    },
    description: { 
        type: DataTypes.TEXT 
    },
    budget: { 
        type: DataTypes.DECIMAL(10, 2), 
        defaultValue: 0 
    }
});

// Связь 1:N (Одна категория содержит много проектов)
// Sequelize сам создаст поле categoryId в таблице Projects
Category.hasMany(Project, { foreignKey: 'categoryId', onDelete: 'CASCADE' });
Project.belongsTo(Category, { foreignKey: 'categoryId' });

module.exports = { sequelize, Category, Project };