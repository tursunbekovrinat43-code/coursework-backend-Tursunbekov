// controllers/authController.js
const bcrypt = require('bcrypt'); // или bcryptjs
const User = require('../models/User');
const jwt = require('jsonwebtoken');

// РЕГИСТРАЦИЯ
exports.register = async (req, res, next) => {
    try {
        const { email, password, role } = req.body;

        // 1. Валидация (Задание 1: минимум 8 символов)
        if (!password || password.length < 8) {
            return res.status(400).json({ error: 'Пароль должен быть не менее 8 символов' });
        }

        // 2. Проверка, существует ли уже такой email
        const existing = await User.findOne({ email });
        if (existing) {
            return res.status(409).json({ error: 'Email уже зарегистрирован' });
        }

        // 3. Хеширование пароля
        const saltRounds = 10;
        const passwordHash = await bcrypt.hash(password, saltRounds);

        // 4. Создание пользователя
        const user = await User.create({ email, passwordHash, role: role || 'user' });
        
        res.status(201).json({ id: user._id, email: user.email, role: user.role });
    } catch (err) { 
        next(err); 
    }
};

// ВХОД (LOGIN)
exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // 1. Ищем пользователя (с паролем)
        const user = await User.findOne({ email }).select('+passwordHash');
        
        // 2. Если не нашли
        if (!user) {
            return res.status(401).json({ error: 'Неверный email или пароль' });
        }

        // 3. Сравниваем пароль
        const isMatch = await bcrypt.compare(password, user.passwordHash);
        
        // 4. Если пароль НЕВЕРНЫЙ — просто возвращаем ошибку и выходим
        if (!isMatch) {
            return res.status(401).json({ error: 'Неверный email или пароль' });
        }

        // 5. Пароль ВЕРНЫЙ! Только теперь генерируем токен
        const token = jwt.sign(
            { id: user._id, role: user.role }, 
            process.env.JWT_SECRET, 
            { expiresIn: '2h' }
        );

        // 6. Отправляем успешный ответ
        res.json({ 
            message: 'Аутентификация успешна', 
            token: token, 
            userId: user._id, 
            role: user.role 
        });

    } catch (err) { 
        next(err); 
    }
};