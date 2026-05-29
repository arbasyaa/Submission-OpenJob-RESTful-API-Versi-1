const express = require('express');
const authController = require('../controllers/authController');
const validate = require('../middlewares/validationMiddleware');
const { loginSchema, refreshSchema } = require('../validators/authValidator');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/', validate(loginSchema), authController.login);
router.put('/', validate(refreshSchema), authController.refresh);
router.delete('/', authMiddleware, validate(refreshSchema), authController.logout);

module.exports = router;
