const Vehicle = require('../models/Vehicle');
const User = require('../models/User');

// @desc    Create new vehicle
// @route   POST /api/vehicles
// @access  Private/Admin
const createVehicle = async (req, res) => {
    try {
        const { name, vehicleNumber, assignedTo, status } = req.body;

        // Check if vehicle number already exists
        const vehicleExists = await Vehicle.findOne({ vehicleNumber });
        if (vehicleExists) {
            return res.status(400).json({ message: 'Vehicle number already exists' });
        }

        const vehicle = await Vehicle.create({
            name,
            vehicleNumber,
            assignedTo: assignedTo || null,
            status: status || 'active'
        });

        // If assigned to a user, update user's assignedVehicles array
        if (assignedTo) {
            await User.findByIdAndUpdate(
                assignedTo,
                { $push: { assignedVehicles: vehicle._id } }
            );
        }

        const populatedVehicle = await Vehicle.findById(vehicle._id).populate('assignedTo', 'name email');

        res.status(201).json({ success: true, data: populatedVehicle });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get all vehicles
// @route   GET /api/vehicles
// @access  Private/Admin
const getVehicles = async (req, res) => {
    try {
        const vehicles = await Vehicle.find().populate('assignedTo', 'name email');
        res.status(200).json({ success: true, count: vehicles.length, data: vehicles });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get vehicle by ID
// @route   GET /api/vehicles/:id
// @access  Private
const getVehicleById = async (req, res) => {
    try {
        const vehicle = await Vehicle.findById(req.params.id).populate('assignedTo', 'name email');

        if (!vehicle) {
            return res.status(404).json({ message: 'Vehicle not found' });
        }

        // If user role, check if vehicle is assigned to them
        if (req.user.role === 'user') {
            if (!vehicle.assignedTo || vehicle.assignedTo._id.toString() !== req.user.id) {
                return res.status(403).json({ message: 'Not authorized to view this vehicle' });
            }
        }

        res.status(200).json({ success: true, data: vehicle });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Update vehicle
// @route   PUT /api/vehicles/:id
// @access  Private/Admin
const updateVehicle = async (req, res) => {
    try {
        const { name, vehicleNumber, assignedTo, status } = req.body;

        const vehicle = await Vehicle.findById(req.params.id);

        if (!vehicle) {
            return res.status(404).json({ message: 'Vehicle not found' });
        }

        // If changing assignment
        if (assignedTo !== undefined) {
            // Remove from old user's assignedVehicles
            if (vehicle.assignedTo) {
                await User.findByIdAndUpdate(
                    vehicle.assignedTo,
                    { $pull: { assignedVehicles: vehicle._id } }
                );
            }

            // Add to new user's assignedVehicles
            if (assignedTo) {
                await User.findByIdAndUpdate(
                    assignedTo,
                    { $push: { assignedVehicles: vehicle._id } }
                );
            }
        }

        vehicle.name = name || vehicle.name;
        vehicle.vehicleNumber = vehicleNumber || vehicle.vehicleNumber;
        vehicle.assignedTo = assignedTo !== undefined ? assignedTo : vehicle.assignedTo;
        vehicle.status = status || vehicle.status;

        const updatedVehicle = await vehicle.save();
        const populatedVehicle = await Vehicle.findById(updatedVehicle._id).populate('assignedTo', 'name email');

        res.status(200).json({ success: true, data: populatedVehicle });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Delete vehicle
// @route   DELETE /api/vehicles/:id
// @access  Private/Admin
const deleteVehicle = async (req, res) => {
    try {
        const vehicle = await Vehicle.findById(req.params.id);

        if (!vehicle) {
            return res.status(404).json({ message: 'Vehicle not found' });
        }

        // Remove from user's assignedVehicles if assigned
        if (vehicle.assignedTo) {
            await User.findByIdAndUpdate(
                vehicle.assignedTo,
                { $pull: { assignedVehicles: vehicle._id } }
            );
        }

        await vehicle.deleteOne();

        res.status(200).json({ success: true, message: 'Vehicle deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get user's assigned vehicles
// @route   GET /api/vehicles/my-vehicles
// @access  Private/User
const getMyVehicles = async (req, res) => {
    try {
        const vehicles = await Vehicle.find({ assignedTo: req.user.id });
        res.status(200).json({ success: true, count: vehicles.length, data: vehicles });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = {
    createVehicle,
    getVehicles,
    getVehicleById,
    updateVehicle,
    deleteVehicle,
    getMyVehicles
};
