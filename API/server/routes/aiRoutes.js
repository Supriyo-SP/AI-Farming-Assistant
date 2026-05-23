const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');
const upload = require('../middleware/uploadMiddleware');

// POST /api/diagnose
router.post('/', upload.single('image'), aiController.diagnoseCrop);

module.exports = router;
