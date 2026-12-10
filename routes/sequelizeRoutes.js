// routes/sequelizeRoutes.js
const express = require('express');
const router = express.Router();
const sequelizeController = require('../controllers/sequelizeController');

router.get('/', sequelizeController.getProjectsWithCategories);
router.post('/categories', sequelizeController.createCategory);
router.post('/projects', sequelizeController.createProject);

module.exports = router;