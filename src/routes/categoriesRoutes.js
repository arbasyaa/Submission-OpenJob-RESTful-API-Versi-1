const express = require('express');
const categoriesController = require('../controllers/categoriesController');
const validate = require('../middlewares/validationMiddleware');
const authMiddleware = require('../middlewares/authMiddleware');
const { categoryCreateSchema, categoryUpdateSchema } = require('../validators/categoryValidator');

const router = express.Router();

router.get('/', categoriesController.getAll);
router.get('/:id', categoriesController.getById);
router.post('/', authMiddleware, validate(categoryCreateSchema), categoriesController.create);
router.put(
	'/:id',
	authMiddleware,
	validate(categoryUpdateSchema),
	categoriesController.update
);
router.delete(
	'/:id',
	authMiddleware,
	categoriesController.remove
);

module.exports = router;
