import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { vehiclesAPI, telemetryAPI } from '../services/api';
import SpeedChart from './Charts/SpeedChart';
import BatteryGauge from './Charts/BatteryGauge';
import TemperatureChart from './Charts/TemperatureChart';
import MapView from './Charts/MapView';

const UserDashboard = () => {
    const { user, logout } = useContext(AuthContext);
    const [vehicles, setVehicles] = useState([]);
    const [selectedVehicle, setSelectedVehicle] = useState(null);
    const [telemetryData, setTelemetryData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchVehicles();
    }, []);

    const fetchVehicles = async () => {
        try {
            const res = await vehiclesAPI.getMyVehicles();
            setVehicles(res.data.data);
        } catch (error) {
            console.error('Error fetching vehicles:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleViewTelemetry = async (vehicle) => {
        setSelectedVehicle(vehicle);
        try {
            const res = await telemetryAPI.getData(vehicle._id);
            setTelemetryData(res.data.data);
        } catch (error) {
            console.error('Error fetching telemetry:', error);
        }
    };

    if (loading) return <div className="flex items-center justify-center min-h-screen">Loading...</div>;

    return (
        <div className="min-h-screen bg-gray-100">
            <nav className="bg-white shadow-lg">
                <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-gray-800">User Dashboard</h1>
                    <div className="flex items-center gap-4">
                        <span className="text-gray-600">Welcome, {user?.name}</span>
                        <button onClick={logout} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
                            Logout
                        </button>
                    </div>
                </div>
            </nav>

            <div className="max-w-7xl mx-auto px-4 py-8">
                <h2 className="text-xl font-semibold mb-6">My Assigned Vehicles</h2>

                {vehicles.length === 0 ? (
                    <div className="bg-white p-8 rounded-lg shadow text-center">
                        <p className="text-gray-600">No vehicles assigned to you yet.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {vehicles.map((vehicle) => (
                            <div key={vehicle._id} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
                                <h3 className="text-lg font-semibold mb-2">{vehicle.name}</h3>
                                <p className="text-gray-600 mb-2">Number: {vehicle.vehicleNumber}</p>
                                <p className="mb-4">
                                    <span className={`px-2 py-1 rounded text-xs ${vehicle.status === 'active' ? 'bg-green-100 text-green-800' :
                                            vehicle.status === 'maintenance' ? 'bg-yellow-100 text-yellow-800' :
                                                'bg-gray-100 text-gray-800'
                                        }`}>
                                        {vehicle.status}
                                    </span>
                                </p>
                                <button
                                    onClick={() => handleViewTelemetry(vehicle)}
                                    className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                                >
                                    View Telemetry
                                </button>
                            </div>
                        ))}
                    </div>
                )}

                {selectedVehicle && telemetryData && (
                    <div className="mt-8 bg-white p-6 rounded-lg shadow">
                        <h3 className="text-xl font-semibold mb-4">
                            Telemetry Data - {selectedVehicle.name} ({selectedVehicle.vehicleNumber})
                        </h3>
                        <p className="text-sm text-gray-600 mb-4">Last Updated: {new Date(telemetryData.lastUpdated).toLocaleString()}</p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <SpeedChart data={telemetryData.speed} />
                            <BatteryGauge percentage={telemetryData.battery[telemetryData.battery.length - 1]} />
                            <TemperatureChart data={telemetryData.temperature} />
                            <MapView lat={telemetryData.gps.lat} lng={telemetryData.gps.lng} />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default UserDashboard;
