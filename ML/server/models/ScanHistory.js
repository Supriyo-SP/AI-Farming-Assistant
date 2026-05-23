const mongoose = require('mongoose');

const scanHistorySchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    default: 'guest-user', // Default for now since Auth isn't fully wired to backend
  },
  disease: {
    type: String,
    required: true,
  },
  severity: {
    type: String,
    required: true,
  },
  confidence: {
    type: String,
    default: 'N/A',
  },
  healthScore: {
    type: Number,
    default: 100,
  },
  treatments: {
    organic: String,
    inorganic: String,
    chemical: String,
  },
  scannedAt: {
    type: Date,
    default: Date.now,
  }
});

const ScanHistory = mongoose.model('ScanHistory', scanHistorySchema);

module.exports = ScanHistory;
