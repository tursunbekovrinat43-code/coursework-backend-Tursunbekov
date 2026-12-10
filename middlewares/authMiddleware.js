// middlewares/authMiddleware.js
const jwt = require('jsonwebtoken');

// 1. Проверяем, есть ли токен и валиден ли он
function verifyToken(req, res, next) {
    // Токен приходит в заголовке Authorization в формате "Bearer <token>"
    const authHeader = req.headers.authorization; 
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Токен авторизации отсутствует' });
    }

    // Отрезаем слово "Bearer " и берем только сам токен
    const token = authHeader.split(' ')[1];

    try {
        // Расшифровываем токен нашим секретным ключом
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // Сохраняем данные (id, role) в запрос
        next();
    } catch (err) {
        return res.status(403).json({ error: 'Недействительный или истекший токен' });
    }
}

// 2. Проверяем роль пользователя
function requireRole(role) {
    return (req, res, next) => {
        if (req.user.role !== role) {
            return res.status(403).json({ error: 'Недостаточно прав доступа' });
        }
        next();
    };
}

module.exports = { verifyToken, requireRole };