const express = require('express');
const router = express.Router();
const { getTelemetry } = require('../controllers/telemetryController');
const { protect } = require('../middleware/auth');

// Protected route - requires authentication
router.get('/:vehicleId', protect, getTelemetry);

module.exports = router;
