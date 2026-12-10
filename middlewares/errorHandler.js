// middlewares/errorHandler.js
function errorHandler(err, req, res, next) {
    console.error('Ошибка сервера:', err.message);
    
    // Если это ошибка валидации Mongoose — возвращаем 400
    if (err.name === 'ValidationError') {
        const messages = Object.values(err.errors).map(e => e.message);
        return res.status(400).json({ success: false, error: messages.join(', ') });
    }

    // Другие ошибки
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
        success: false,
        error: err.message || 'Внутренняя ошибка сервера'
    });
}
module.exports = errorHandler;