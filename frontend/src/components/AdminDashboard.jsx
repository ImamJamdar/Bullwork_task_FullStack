import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { vehiclesAPI, usersAPI, telemetryAPI } from '../services/api';
import SpeedChart from './Charts/SpeedChart';
import BatteryGauge from './Charts/BatteryGauge';
import TemperatureChart from './Charts/TemperatureChart';
import MapView from './Charts/MapView';

const AdminDashboard = () => {
    const { user, logout } = useContext(AuthContext);
    const [vehicles, setVehicles] = useState([]);
    const [users, setUsers] = useState([]);
    const [selectedVehicle, setSelectedVehicle] = useState(null);
    const [telemetryData, setTelemetryData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showAddForm, setShowAddForm] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [editingVehicle, setEditingVehicle] = useState(null);
    const [activeTab, setActiveTab] = useState('vehicles'); // 'vehicles' or 'users'
    const [showAddUserForm, setShowAddUserForm] = useState(false);
    const [formData, setFormData] = useState({ name: '', vehicleNumber: '', assignedTo: '', status: 'active' });
    const [userFormData, setUserFormData] = useState({ name: '', email: '', password: '', role: 'user' });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [vehiclesRes, usersRes] = await Promise.all([
                vehiclesAPI.getAll(),
                usersAPI.getAll()
            ]);
            setVehicles(vehiclesRes.data.data);
            setUsers(usersRes.data.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddVehicle = async (e) => {
        e.preventDefault();
        try {
            await vehiclesAPI.create(formData);
            setShowAddForm(false);
            setFormData({ name: '', vehicleNumber: '', assignedTo: '', status: 'active' });
            fetchData();
        } catch (error) {
            alert(error.response?.data?.message || 'Error adding vehicle');
        }
    };

    const handleEditVehicle = (vehicle) => {
        setEditingVehicle(vehicle);
        setFormData({
            name: vehicle.name,
            vehicleNumber: vehicle.vehicleNumber,
            assignedTo: vehicle.assignedTo?._id || '',
            status: vehicle.status
        });
        setShowEditModal(true);
    };

    const handleUpdateVehicle = async (e) => {
        e.preventDefault();
        try {
            await vehiclesAPI.update(editingVehicle._id, formData);
            setShowEditModal(false);
            setEditingVehicle(null);
            setFormData({ name: '', vehicleNumber: '', assignedTo: '', status: 'active' });
            fetchData();
        } catch (error) {
            alert(error.response?.data?.message || 'Error updating vehicle');
        }
    };

    const handleDeleteVehicle = async (id) => {
        if (window.confirm('Are you sure you want to delete this vehicle?')) {
            try {
                await vehiclesAPI.delete(id);
                fetchData();
            } catch (error) {
                alert('Error deleting vehicle');
            }
        }
    };

    const handleAddUser = async (e) => {
        e.preventDefault();
        try {
            await usersAPI.create(userFormData);
            setShowAddUserForm(false);
            setUserFormData({ name: '', email: '', password: '', role: 'user' });
            fetchData();
        } catch (error) {
            alert(error.response?.data?.message || 'Error adding user');
        }
    };

    const handleDeleteUser = async (id) => {
        if (window.confirm('Are you sure you want to delete this user? All assigned vehicles will be unassigned.')) {
            try {
                await usersAPI.delete(id);
                fetchData();
            } catch (error) {
                alert(error.response?.data?.message || 'Error deleting user');
            }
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
                    <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>
                    <div className="flex items-center gap-4">
                        <span className="text-gray-600">Welcome, {user?.name}</span>
                        <button onClick={logout} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
                            Logout
                        </button>
                    </div>
                </div>
            </nav>

            <div className="max-w-7xl mx-auto px-4 py-8">
                {/* Tab Navigation */}
                <div className="mb-6 border-b border-gray-200">
                    <div className="flex space-x-8">
                        <button
                            onClick={() => setActiveTab('vehicles')}
                            className={`pb-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'vehicles'
                                ? 'border-blue-500 text-blue-600'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                }`}
                        >
                            Vehicle Management
                        </button>
                        <button
                            onClick={() => setActiveTab('users')}
                            className={`pb-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'users'
                                ? 'border-blue-500 text-blue-600'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                }`}
                        >
                            User Management
                        </button>
                    </div>
                </div>

                {/* Vehicle Management Tab */}
                {activeTab === 'vehicles' && (
                    <>
                        <div className="mb-6 flex justify-between items-center">
                            <h2 className="text-xl font-semibold">Vehicles</h2>
                            <button
                                onClick={() => setShowAddForm(!showAddForm)}
                                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                            >
                                {showAddForm ? 'Cancel' : 'Add Vehicle'}
                            </button>
                        </div>

                        {showAddForm && (
                            <form onSubmit={handleAddVehicle} className="bg-white p-6 rounded-lg shadow mb-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        placeholder="Vehicle Name"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="px-4 py-2 border rounded"
                                        required
                                    />
                                    <input
                                        type="text"
                                        placeholder="Vehicle Number"
                                        value={formData.vehicleNumber}
                                        onChange={(e) => setFormData({ ...formData, vehicleNumber: e.target.value })}
                                        className="px-4 py-2 border rounded"
                                        required
                                    />
                                    <select
                                        value={formData.assignedTo}
                                        onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}
                                        className="px-4 py-2 border rounded"
                                    >
                                        <option value="">Unassigned</option>
                                        {users.filter(u => u.role === 'user').map(u => (
                                            <option key={u._id} value={u._id}>{u.name} ({u.email})</option>
                                        ))}
                                    </select>
                                    <select
                                        value={formData.status}
                                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                        className="px-4 py-2 border rounded"
                                    >
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                        <option value="maintenance">Maintenance</option>
                                    </select>
                                </div>
                                <button type="submit" className="mt-4 bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
                                    Add Vehicle
                                </button>
                            </form>
                        )}

                        <div className="bg-white rounded-lg shadow overflow-hidden">
                            <table className="min-w-full">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Number</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Assigned To</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {vehicles.map((vehicle) => (
                                        <tr key={vehicle._id}>
                                            <td className="px-6 py-4">{vehicle.name}</td>
                                            <td className="px-6 py-4">{vehicle.vehicleNumber}</td>
                                            <td className="px-6 py-4">{vehicle.assignedTo?.name || 'Unassigned'}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2 py-1 rounded text-xs ${vehicle.status === 'active' ? 'bg-green-100 text-green-800' :
                                                    vehicle.status === 'maintenance' ? 'bg-yellow-100 text-yellow-800' :
                                                        'bg-gray-100 text-gray-800'
                                                    }`}>
                                                    {vehicle.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 space-x-2">
                                                <button
                                                    onClick={() => handleEditVehicle(vehicle)}
                                                    className="text-green-600 hover:text-green-800"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => handleViewTelemetry(vehicle)}
                                                    className="text-blue-600 hover:text-blue-800"
                                                >
                                                    View Data
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteVehicle(vehicle._id)}
                                                    className="text-red-600 hover:text-red-800"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}

                {/* User Management Tab */}
                {activeTab === 'users' && (
                    <>
                        <div className="mb-6 flex justify-between items-center">
                            <h2 className="text-xl font-semibold">Users</h2>
                            <button
                                onClick={() => setShowAddUserForm(!showAddUserForm)}
                                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                            >
                                {showAddUserForm ? 'Cancel' : 'Add User'}
                            </button>
                        </div>

                        {showAddUserForm && (
                            <form onSubmit={handleAddUser} className="bg-white p-6 rounded-lg shadow mb-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        placeholder="Full Name"
                                        value={userFormData.name}
                                        onChange={(e) => setUserFormData({ ...userFormData, name: e.target.value })}
                                        className="px-4 py-2 border rounded"
                                        required
                                    />
                                    <input
                                        type="email"
                                        placeholder="Email Address"
                                        value={userFormData.email}
                                        onChange={(e) => setUserFormData({ ...userFormData, email: e.target.value })}
                                        className="px-4 py-2 border rounded"
                                        required
                                    />
                                    <input
                                        type="password"
                                        placeholder="Password (min 6 characters)"
                                        value={userFormData.password}
                                        onChange={(e) => setUserFormData({ ...userFormData, password: e.target.value })}
                                        className="px-4 py-2 border rounded"
                                        minLength="6"
                                        required
                                    />
                                    <select
                                        value={userFormData.role}
                                        onChange={(e) => setUserFormData({ ...userFormData, role: e.target.value })}
                                        className="px-4 py-2 border rounded"
                                    >
                                        <option value="user">User</option>
                                        <option value="admin">Admin</option>
                                    </select>
                                </div>
                                <button type="submit" className="mt-4 bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
                                    Add User
                                </button>
                            </form>
                        )}
                        <div className="bg-white rounded-lg shadow overflow-hidden">
                            <table className="min-w-full">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Assigned Vehicles</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {users.map((u) => (
                                        <tr key={u._id}>
                                            <td className="px-6 py-4">{u.name}</td>
                                            <td className="px-6 py-4">{u.email}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2 py-1 rounded text-xs ${u.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'
                                                    }`}>
                                                    {u.role}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                {u.assignedVehicles?.length > 0 ? (
                                                    <div className="text-sm">
                                                        {u.assignedVehicles.map((v, idx) => (
                                                            <div key={idx} className="text-gray-600">
                                                                {vehicles.find(vehicle => vehicle._id === v)?.name || 'Unknown'}
                                                            </div>
                                                        ))}
                                                    </div>
                                                ) : (
                                                    <span className="text-gray-400">No vehicles</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4">
                                                {u.role !== 'admin' && (
                                                    <button
                                                        onClick={() => handleDeleteUser(u._id)}
                                                        className="text-red-600 hover:text-red-800"
                                                    >
                                                        Delete
                                                    </button>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}

                {/* Telemetry Section */}
                {selectedVehicle && telemetryData && (
                    <div className="mt-8 bg-white p-6 rounded-lg shadow">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-semibold">
                                Telemetry Data - {selectedVehicle.name} ({selectedVehicle.vehicleNumber})
                            </h3>
                            <button
                                onClick={() => {
                                    setSelectedVehicle(null);
                                    setTelemetryData(null);
                                }}
                                className="text-gray-500 hover:text-gray-700"
                            >
                                ✕ Close
                            </button>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">Last Updated: {new Date(telemetryData.lastUpdated).toLocaleString()}</p>

                        <div className="grid grid-cols-2 gap-6">
                            <SpeedChart data={telemetryData.speed} />
                            <BatteryGauge percentage={telemetryData.battery[telemetryData.battery.length - 1]} />
                            <TemperatureChart data={telemetryData.temperature} />
                            <MapView lat={telemetryData.gps.lat} lng={telemetryData.gps.lng} />
                        </div>
                    </div>
                )}
            </div>

            {/* Edit Vehicle Modal */}
            {showEditModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-full max-w-md">
                        <h3 className="text-xl font-semibold mb-4">Edit Vehicle</h3>
                        <form onSubmit={handleUpdateVehicle}>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Vehicle Name</label>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-4 py-2 border rounded"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Vehicle Number</label>
                                    <input
                                        type="text"
                                        value={formData.vehicleNumber}
                                        onChange={(e) => setFormData({ ...formData, vehicleNumber: e.target.value })}
                                        className="w-full px-4 py-2 border rounded"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Assign To User</label>
                                    <select
                                        value={formData.assignedTo}
                                        onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}
                                        className="w-full px-4 py-2 border rounded"
                                    >
                                        <option value="">Unassigned</option>
                                        {users.filter(u => u.role === 'user').map(u => (
                                            <option key={u._id} value={u._id}>{u.name} ({u.email})</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                                    <select
                                        value={formData.status}
                                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                        className="w-full px-4 py-2 border rounded"
                                    >
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                        <option value="maintenance">Maintenance</option>
                                    </select>
                                </div>
                            </div>
                            <div className="mt-6 flex justify-end space-x-3">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowEditModal(false);
                                        setEditingVehicle(null);
                                        setFormData({ name: '', vehicleNumber: '', assignedTo: '', status: 'active' });
                                    }}
                                    className="px-4 py-2 border border-gray-300 rounded text-gray-700 hover:bg-gray-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                                >
                                    Update Vehicle
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
