const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Vehicle = require('./models/Vehicle');
require('dotenv').config();

const seedDatabase = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/vehicle-management');
        console.log('MongoDB Connected');

        // Clear existing data
        await User.deleteMany({});
        await Vehicle.deleteMany({});
        console.log('Cleared existing data');

        // Create admin user
        const adminPassword = await bcrypt.hash('admin123', 10);
        const admin = await User.create({
            name: 'Admin User',
            email: 'admin@test.com',
            password: 'admin123',
            role: 'admin'
        });
        console.log('Admin user created');

        // Create regular users
        const user1 = await User.create({
            name: 'John Doe',
            email: 'user@test.com',
            password: 'user123',
            role: 'user'
        });

        const user2 = await User.create({
            name: 'Jane Smith',
            email: 'jane@test.com',
            password: 'user123',
            role: 'user'
        });
        console.log('Regular users created');

        // Create vehicles
        const vehicle1 = await Vehicle.create({
            name: 'Tesla Model 3',
            vehicleNumber: 'MH12AB1234',
            assignedTo: user1._id,
            status: 'active'
        });

        const vehicle2 = await Vehicle.create({
            name: 'Toyota Prius',
            vehicleNumber: 'MH14CD5678',
            assignedTo: user1._id,
            status: 'active'
        });

        const vehicle3 = await Vehicle.create({
            name: 'Nissan Leaf',
            vehicleNumber: 'MH01EF9012',
            assignedTo: user2._id,
            status: 'active'
        });

        const vehicle4 = await Vehicle.create({
            name: 'BMW i3',
            vehicleNumber: 'DL08GH3456',
            assignedTo: null,
            status: 'inactive'
        });

        const vehicle5 = await Vehicle.create({
            name: 'Chevrolet Bolt',
            vehicleNumber: 'KA05IJ7890',
            assignedTo: null,
            status: 'maintenance'
        });

        console.log('Vehicles created');

        // Update users with assigned vehicles
        user1.assignedVehicles = [vehicle1._id, vehicle2._id];
        await user1.save();

        user2.assignedVehicles = [vehicle3._id];
        await user2.save();

        console.log('User assignments updated');

        console.log('\n=== Seed Data Summary ===');
        console.log('\nAdmin Credentials:');
        console.log('Email: admin@test.com');
        console.log('Password: admin123');
        console.log('\nUser Credentials:');
        console.log('Email: user@test.com');
        console.log('Password: user123');
        console.log('\nEmail: jane@test.com');
        console.log('Password: user123');
        console.log('\nVehicles Created: 5');
        console.log('Assigned Vehicles: 3');
        console.log('Unassigned Vehicles: 2');
        console.log('\n========================\n');

        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();
