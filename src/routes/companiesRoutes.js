const express = require('express');
const companiesController = require('../controllers/companiesController');
const validate = require('../middlewares/validationMiddleware');
const authMiddleware = require('../middlewares/authMiddleware');
const { companyCreateSchema, companyUpdateSchema } = require('../validators/companyValidator');

const router = express.Router();

router.get('/', companiesController.getAll);
router.get('/:id', companiesController.getById);
router.post('/', authMiddleware, validate(companyCreateSchema), companiesController.create);
router.put(
	'/:id',
	authMiddleware,
	validate(companyUpdateSchema),
	companiesController.update
);
router.delete(
	'/:id',
	authMiddleware,
	companiesController.remove
);

module.exports = router;
