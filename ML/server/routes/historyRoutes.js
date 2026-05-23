const express = require('express');
const router = express.Router();
const historyController = require('../controllers/historyController');

// Routes
router.post('/save', historyController.saveScan);
router.get('/', historyController.getHistory);
router.get('/predict', historyController.getPrediction);

module.exports = router;
