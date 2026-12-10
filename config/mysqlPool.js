// config/mysqlPool.js
const mysql = require('mysql2/promise');

// Создаем пул соединений
const pool = mysql.createPool({
    host: process.env.MYSQL_HOST || 'localhost',
    user: process.env.MYSQL_USER || 'root',
    password: process.env.MYSQL_PASSWORD || '',
    database: 'portfolio_sql',
    waitForConnections: true,
    connectionLimit: 10
});

// Функция добавления проекта через параметризованный запрос
async function createSqlProject(title, category, repoUrl) {
    const sql = 'INSERT INTO projects (title, category, repo_url) VALUES (?, ?, ?)';
    // execute безопасно подставляет значения вместо знаков ?
    const [result] = await pool.execute(sql, [title, category, repoUrl]);
    return { id: result.insertId, title, category, repoUrl };
}

module.exports = { pool, createSqlProject };