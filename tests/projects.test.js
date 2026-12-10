const request = require('supertest');
const app = require('../app');
const mongoose = require('mongoose');

// Увеличиваем время ожидания для всех тестов до 15 секунд
jest.setTimeout(15000); 

describe('Тестирование API портфолио (/api/projects)', () => {
    
    // ПЕРЕД всеми тестами: подключаемся к базе данных
    beforeAll(async () => {
        try {
            await mongoose.connect('mongodb://127.0.0.1:27017/portfolio_db');
            console.log('База данных для тестов подключена!');
        } catch (err) {
            console.error('Ошибка подключения к базе в тестах:', err);
        }
    });

    // ПОСЛЕ всех тестов: отключаемся от базы, чтобы Jest смог завершиться
    afterAll(async () => {
        await mongoose.connection.close();
    });

    // Тест 1: GET запрос
    test('GET /api/projects должен возвращать статус 200 и массив', async () => {
        const res = await request(app).get('/api/projects');
        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body.data)).toBe(true); 
    });

    // Тест 2: POST без токена
    test('POST /api/projects без токена должен возвращать 401', async () => {
        const res = await request(app)
            .post('/api/projects')
            .send({ title: 'Новый проект', description: 'Тест' });
        expect(res.statusCode).toBe(401);
    });

    // Тест 3: Ошибка 404
    test('GET несуществующего маршрута должен возвращать 404', async () => {
        const res = await request(app).get('/api/random-unknown-route');
        expect(res.statusCode).toBe(404);
    });
});
