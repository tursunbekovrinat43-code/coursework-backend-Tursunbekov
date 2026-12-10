// config/mongoClient.js
const { MongoClient } = require('mongodb');

// Адрес базы данных (локально на твоем компьютере)
const url = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017';

const client = new MongoClient(url);

async function connectDB() {
    await client.connect();
    console.log('Успешное подключение к серверу MongoDB');
    
    // Выбираем базу данных portfolio_db (создастся автоматически)
    return client.db('portfolio_db');
}

module.exports = connectDB;