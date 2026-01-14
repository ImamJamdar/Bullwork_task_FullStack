# Quick Start Guide

## Prerequisites Check
- [ ] Node.js installed (v16+)
- [ ] MongoDB installed and running
- [ ] Git installed (optional)

## Setup Steps

### 1. Backend Setup (5 minutes)

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Start MongoDB (Windows)
net start MongoDB

# Seed the database with test data
node seed.js

# Start the backend server
npm run dev
```

✅ Backend should be running on http://localhost:5000

### 2. Frontend Setup (3 minutes)

Open a NEW terminal window:

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

✅ Frontend should be running on http://localhost:5173

### 3. Access the Application

Open your browser and go to: **http://localhost:5173**

### 4. Login

**Admin Access:**
- Email: `admin@test.com`
- Password: `admin123`

**User Access:**
- Email: `user@test.com`
- Password: `user123`

## What to Test

### As Admin:
1. ✅ View all vehicles in the table
2. ✅ Click "Add Vehicle" to create a new vehicle
3. ✅ Assign vehicles to users from the dropdown
4. ✅ Click "View Data" to see telemetry charts
5. ✅ Delete vehicles

### As User:
1. ✅ View only your assigned vehicles
2. ✅ Click "View Telemetry" to see vehicle data
3. ✅ See speed, battery, temperature charts
4. ✅ View GPS location

## Troubleshooting

### MongoDB Connection Error
```bash
# Make sure MongoDB is running
# Windows:
net start MongoDB

# Check if MongoDB is accessible
mongo --version
```

### Port Already in Use
```bash
# Backend (Port 5000)
# Change PORT in backend/.env

# Frontend (Port 5173)
# Change port in frontend/vite.config.js
```

### Dependencies Installation Failed
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

## API Testing (Optional)

Use Postman or Thunder Client to test the API:

### 1. Login
```
POST http://localhost:5000/api/auth/login
Body: {
  "email": "admin@test.com",
  "password": "admin123"
}
```

Copy the token from the response.

### 2. Get All Vehicles
```
GET http://localhost:5000/api/vehicles
Headers: {
  "Authorization": "Bearer YOUR_TOKEN_HERE"
}
```

## Next Steps

- [ ] Explore the admin dashboard
- [ ] Test vehicle creation and assignment
- [ ] View telemetry data visualizations
- [ ] Test user dashboard with different accounts
- [ ] Review the code structure
- [ ] Read the full README.md for API documentation

## Support

If you encounter any issues:
1. Check that MongoDB is running
2. Verify both backend and frontend are running
3. Check the browser console for errors
4. Check the terminal for server errors
5. Ensure all dependencies are installed

---

**Enjoy exploring the Vehicle Management System! 🚗📊**
