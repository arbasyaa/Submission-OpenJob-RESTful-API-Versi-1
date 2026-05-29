const express = require('express');
const profileController = require('../controllers/profileController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(authMiddleware);
router.get('/', profileController.getProfile);
router.get('/applications', profileController.getApplications);
router.get('/bookmarks', profileController.getBookmarks);

module.exports = router;
