const express = require('express');
const applicationsController = require('../controllers/applicationsController');
const validate = require('../middlewares/validationMiddleware');
const authMiddleware = require('../middlewares/authMiddleware');
const { applicationCreateSchema, applicationUpdateSchema } = require('../validators/applicationValidator');

const router = express.Router();

router.use(authMiddleware);

router.post('/', validate(applicationCreateSchema), applicationsController.create);
router.get('/', applicationsController.getAll);
router.get(
	'/user/:userId',
	applicationsController.getByUserId
);
router.get(
	'/job/:jobId',
	applicationsController.getByJobId
);
router.get(
	'/:id',
	applicationsController.getById
);
router.put(
	'/:id',
	validate(applicationUpdateSchema),
	applicationsController.update
);
router.delete(
	'/:id',
	applicationsController.remove
);

module.exports = router;
