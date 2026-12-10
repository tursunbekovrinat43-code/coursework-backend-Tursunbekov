// models/projectModel.js

// Наши данные (массив)
let projects = [{ id: 1, title: 'Интернет-магазин', tech: 'Node.js' }];

// Функция получить все проекты
exports.findAll = () => {
    return projects;
};

// Функция создать проект
exports.create = (projectData) => {
    const newProject = { id: Date.now(), ...projectData };
    projects.push(newProject);
    return newProject;
};

// Функция удалить проект (возвращает true, если удалил, и false, если не нашел)
exports.deleteById = (id) => {
    const index = projects.findIndex(p => p.id === Number(id));
    if (index === -1) return false; // Не нашли
    
    projects.splice(index, 1);
    return true; // Успешно удалили
};