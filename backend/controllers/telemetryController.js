const Vehicle = require('../models/Vehicle');

// @desc    Get telemetry data for a vehicle
// @route   GET /api/telemetry/:vehicleId
// @access  Private
const getTelemetry = async (req, res) => {
    try {
        const { vehicleId } = req.params;
        const vehicle = await Vehicle.findById(vehicleId);

        // Default coordinates (Pune, MH)
        let baseLat = 18.5204;
        let baseLng = 73.8567;

        if (vehicle && vehicle.vehicleNumber) {
            const stateCode = vehicle.vehicleNumber.substring(0, 2).toUpperCase();

            // Map state codes to major city coordinates
            const stateCoordinates = {
                'MH': { lat: 18.5204, lng: 73.8567 }, // Pune, Maharashtra
                'DL': { lat: 28.7041, lng: 77.1025 }, // Delhi
                'KA': { lat: 12.9716, lng: 77.5946 }, // Bangalore, Karnataka
                'TN': { lat: 13.0827, lng: 80.2707 }, // Chennai, Tamil Nadu
                'GJ': { lat: 23.0225, lng: 72.5714 }, // Ahmedabad, Gujarat
                'WB': { lat: 22.5726, lng: 88.3639 }, // Kolkata, West Bengal
                'TS': { lat: 17.3850, lng: 78.4867 }, // Hyderabad, Telangana
                'AP': { lat: 16.5062, lng: 80.6480 }, // Vijayawada, Andhra Pradesh
                'KL': { lat: 9.9312, lng: 76.2673 },  // Kochi, Kerala
                'RJ': { lat: 26.9124, lng: 75.7873 }, // Jaipur, Rajasthan
                'UP': { lat: 26.8467, lng: 80.9462 }, // Lucknow, Uttar Pradesh
                'MP': { lat: 23.2599, lng: 77.4126 }, // Bhopal, Madhya Pradesh
                'PB': { lat: 30.9010, lng: 75.8573 }, // Ludhiana, Punjab
                'HR': { lat: 28.4595, lng: 77.0266 }, // Gurgaon, Haryana
                'OR': { lat: 20.2961, lng: 85.8245 }, // Bhubaneswar, Odisha
            };

            if (stateCoordinates[stateCode]) {
                baseLat = stateCoordinates[stateCode].lat;
                baseLng = stateCoordinates[stateCode].lng;
            }
        }

        // Generate random telemetry data for demonstration
        const generateRandomData = (count, min, max) => {
            return Array.from({ length: count }, () =>
                Math.floor(Math.random() * (max - min + 1)) + min
            );
        };

        const telemetryData = {
            vehicleId,
            speed: generateRandomData(20, 0, 120), // 20 data points, 0-120 km/h
            battery: generateRandomData(20, 20, 100), // 20 data points, 20-100%
            temperature: generateRandomData(20, 15, 45), // 20 data points, 15-45°C
            gps: {
                // Add small random variation to simulate movement within the city
                lat: baseLat + (Math.random() - 0.5) * 0.05,
                lng: baseLng + (Math.random() - 0.5) * 0.05
            },
            lastUpdated: new Date().toISOString()
        };

        res.status(200).json({ success: true, data: telemetryData });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = { getTelemetry };
