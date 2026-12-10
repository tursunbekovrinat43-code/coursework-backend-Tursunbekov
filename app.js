require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
// Используем фигурные скобки, чтобы убрать желтое предупреждение в терминале
const { rateLimit } = require('express-rate-limit'); 

// Импорты твоих Middleware
const requestLogger = require('./middlewares/logger');
const errorHandler = require('./middlewares/errorHandler');

// Импорты твоих Роутов
const portfolioRoutes = require('./routes/portfolioRoutes');
const projectsRoutes = require('./routes/projects');
const sqlRoutes = require('./routes/sqlRoutes');
const authRoutes = require('./routes/authRoutes');
const sequelizeRoutes = require('./routes/sequelizeRoutes');

const app = express();

const mongoSanitize = require('express-mongo-sanitize');

const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const swaggerDocument = YAML.load('./docs/swagger.yaml');


// ==========================================
// БЕЗОПАСНОСТЬ (ЛР13)
// ==========================================
app.use(helmet());

app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:3000'],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Общий лимит
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, 
    max: 100, 
    message: { error: 'Слишком много запросов с вашего IP, попробуйте позже' }
});
app.use('/api/', apiLimiter);

// Строгий лимит для логина
const loginLimiter = rateLimit({
    windowMs: 10 * 60 * 1000, 
    max: 5, 
    message: { error: 'Превышено число попыток входа. Повторите через 10 минут.' }
});
app.use('/api/auth/login', loginLimiter);

// ==========================================
// ПАРСИНГ И ЛОГИРОВАНИЕ
// ==========================================
// Ограничиваем размер JSON до 10 КБ (Задание 2)
app.use(express.json({ limit: '10kb' }));
app.use(requestLogger);

// ==========================================
// EJS И СТАТИКА (ЛР6)
// ==========================================
app.set('view engine', 'ejs');
app.use(express.static('public'));

// ==========================================
// МАРШРУТЫ (Должны быть до 404!)
// ==========================================
app.use('/api/portfolio', portfolioRoutes);
app.use('/api/projects', projectsRoutes);
app.use('/api/sql/projects', sqlRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/sequelize', sequelizeRoutes);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Раздаем статические файлы React-сборки
app.use(express.static('dist'));
// ==========================================
// ОБРАБОТКА ОШИБОК
// ==========================================
// 404
app.use((req, res) => {
    res.status(404).json({ error: 'Маршрут не найден' });
});
// Централизованный errorHandler
app.use(errorHandler);

module.exports = app;