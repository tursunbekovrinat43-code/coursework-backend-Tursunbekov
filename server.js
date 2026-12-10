// server.js
require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./app');

// Подключаемся к MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/portfolio_db')
    .then(() => console.log('Успешное подключение к MongoDB через Mongoose'))
    .catch(err => console.error('Ошибка подключения к MongoDB:', err));

// Запускаем сервер
const port = 3000;
app.listen(port, () => {
    console.log(`Сервер работает: http://localhost:${port}`);
});