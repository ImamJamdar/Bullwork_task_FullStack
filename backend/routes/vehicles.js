const express = require('express');
const router = express.Router();
const {
    createVehicle,
    getVehicles,
    getVehicleById,
    updateVehicle,
    deleteVehicle,
    getMyVehicles
} = require('../controllers/vehicleController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/rbac');

// Protected routes - all require authentication
router.use(protect);

// User can get their assigned vehicles
router.get('/my-vehicles', getMyVehicles);

// Admin-only routes
router.route('/')
    .get(authorize('admin'), getVehicles)
    .post(authorize('admin'), createVehicle);

router.route('/:id')
    .get(getVehicleById) // Both admin and user can view (with restrictions)
    .put(authorize('admin'), updateVehicle)
    .delete(authorize('admin'), deleteVehicle);

module.exports = router;
