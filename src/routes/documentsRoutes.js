const express = require('express');
const path = require('path');
const fs = require('fs');
const multer = require('multer');
const documentsController = require('../controllers/documentsController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

const uploadDir = path.join(process.cwd(), 'uploads');

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${unique}${ext}`);
  },
});

const upload = multer({ storage });

router.get('/', documentsController.getAll);
router.get('/:id', documentsController.getById);
router.post('/', authMiddleware, upload.single('document'), documentsController.create);
router.delete(
  '/:id',
  authMiddleware,
  documentsController.remove
);

module.exports = router;
