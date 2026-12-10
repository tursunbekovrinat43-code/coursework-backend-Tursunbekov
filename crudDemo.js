// crudDemo.js
const { ObjectId } = require('mongodb');
const connectDB = require('./config/mongoClient');

async function demoCRUD() {
    const db = await connectDB();
    const projects = db.collection('projects'); // Коллекция (как таблица в SQL)

    // 1. CREATE (Создание записи)
    const res = await projects.insertOne({ 
        title: 'AI Чат-бот', 
        tags: ['Node.js', 'OpenAI'], 
        views: 0 
    });
    console.log('Добавлен документ с ID:', res.insertedId);

    // 2. READ (Поиск записей)
    // Ищем все проекты, в массиве tags которых есть 'Node.js'
    const all = await projects.find({ tags: 'Node.js' }).toArray();
    console.log('Найденные проекты:', all);

    // 3. UPDATE (Обновление)
    // Находим по ID и увеличиваем поле views на 1 ($inc)
    await projects.updateOne(
        { _id: res.insertedId }, 
        { $inc: { views: 1 } }
    );
    console.log('Счетчик просмотров увеличен');

    // 4. DELETE (Удаление) - пока закомментируем, чтобы данные остались в базе
    // await projects.deleteOne({ _id: res.insertedId });

    process.exit(0); // Завершаем процесс
}

demoCRUD();