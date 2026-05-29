const express = require('express');
const jobsController = require('../controllers/jobsController');
const bookmarksController = require('../controllers/bookmarksController');
const validate = require('../middlewares/validationMiddleware');
const authMiddleware = require('../middlewares/authMiddleware');
const { jobCreateSchema, jobUpdateSchema } = require('../validators/jobValidator');

const router = express.Router();

router.get('/', jobsController.getAll);
router.get('/company/:companyId', jobsController.getByCompanyId);
router.get('/category/:categoryId', jobsController.getByCategoryId);
router.get('/:id', jobsController.getById);

router.post('/', authMiddleware, validate(jobCreateSchema), jobsController.create);
router.put(
	'/:id',
	authMiddleware,
	validate(jobUpdateSchema),
	jobsController.update
);
router.delete(
	'/:id',
	authMiddleware,
	jobsController.remove
);

router.post(
	'/:jobId/bookmark',
	authMiddleware,
	bookmarksController.create
);
router.get(
	'/:jobId/bookmark/:id',
	authMiddleware,
	bookmarksController.getById
);
router.delete(
	'/:jobId/bookmark',
	authMiddleware,
	bookmarksController.removeByJob
);

module.exports = router;
