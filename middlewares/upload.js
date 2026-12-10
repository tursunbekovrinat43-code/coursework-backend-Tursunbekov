// middlewares/upload.js
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'public/uploads/'); // Куда сохраняем
    },
    filename: (req, file, cb) => {
        // Делаем уникальное имя: текущее время + расширение файла (.jpg, .png)
        const uniqueName = Date.now() + path.extname(file.originalname);
        cb(null, uniqueName);
    }
});

const fileFilter = (req, file, cb) => {
    // Пропускаем только картинки
    if (file.mimetype.startsWith('image/')) {
        cb(null, true);
    } else {
        cb(new Error('Разрешена загрузка только изображений!'), false);
    }
};


module.exports = multer({ 
    storage, 
    fileFilter, 
    limits: { fileSize: 2 * 1024 * 1024 } // Лимит 2 МБ
});