const express = require('express');
const usersController = require('../controllers/usersController');
const validate = require('../middlewares/validationMiddleware');
const { userCreateSchema } = require('../validators/userValidator');

const router = express.Router();

router.post('/', validate(userCreateSchema), usersController.register);
router.get('/:id', usersController.getById);

module.exports = router;
