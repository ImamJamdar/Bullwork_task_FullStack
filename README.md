# Vehicle Management System

A full-stack vehicle management system with JWT authentication, Role-Based Access Control (RBAC), and real-time telemetry data visualization.

## 🚀 Features

### Backend
- ✅ JWT Authentication with secure password hashing
- ✅ Role-Based Access Control (Admin & User roles)
- ✅ RESTful API with Express.js
- ✅ MongoDB database with Mongoose ODM
- ✅ User Management (CRUD operations - Admin only)
- ✅ Vehicle Management (CRUD operations - Admin only)
- ✅ Vehicle Assignment to Users
- ✅ Telemetry API with sample data generation
- ✅ Input validation and error handling
- ✅ CORS enabled for frontend integration

### Frontend
- ✅ React 18 with Vite
- ✅ Tailwind CSS for styling
- ✅ Protected routes with role-based access
- ✅ Admin Dashboard with vehicle management
- ✅ User Dashboard showing assigned vehicles
- ✅ Real-time data visualization:
  - Speed line chart
  - Battery gauge
  - Temperature area chart
  - GPS location map
- ✅ Responsive UI design
- ✅ Loading and error states
- ✅ Context API for state management

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (v5 or higher)
- npm or yarn

## 🛠️ Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd vehicle-management-system
```

### 2. Backend Setup

```bash
cd backend
npm install
```

#### Configure Environment Variables

Create a `.env` file in the `backend` directory:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/vehicle-management
JWT_SECRET=your-super-secret-jwt-key-change-in-production-123456
CORS_ORIGIN=http://localhost:5173
```

#### Start MongoDB

Make sure MongoDB is running on your system:

```bash
# Windows (if MongoDB is installed as a service)
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
```

#### Seed the Database

Populate the database with test data:

```bash
node seed.js
```

This will create:
- 1 Admin user
- 2 Regular users
- 5 Vehicles (3 assigned, 2 unassigned)

#### Start the Backend Server

```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
```

#### Configure Environment Variables

Create a `.env` file in the `frontend` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

#### Start the Frontend Development Server

```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## 🔐 Test Credentials

### Admin Account
- **Email:** admin@test.com
- **Password:** admin123

### User Accounts
- **Email:** user@test.com
- **Password:** user123

- **Email:** jane@test.com
- **Password:** user123

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "admin@test.com",
  "password": "admin123"
}

Response:
{
  "success": true,
  "token": "jwt-token-here",
  "user": {
    "id": "user-id",
    "name": "Admin User",
    "email": "admin@test.com",
    "role": "admin"
  }
}
```

#### Get Current User
```http
GET /auth/me
Authorization: Bearer <token>

Response:
{
  "success": true,
  "data": { user object }
}
```

### User Management (Admin Only)

#### Get All Users
```http
GET /users
Authorization: Bearer <admin-token>
```

#### Create User
```http
POST /users
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "name": "New User",
  "email": "newuser@test.com",
  "password": "password123",
  "role": "user"
}
```

#### Update User
```http
PUT /users/:id
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "name": "Updated Name",
  "email": "updated@test.com",
  "role": "user"
}
```

#### Delete User
```http
DELETE /users/:id
Authorization: Bearer <admin-token>
```

### Vehicle Management

#### Get All Vehicles (Admin)
```http
GET /vehicles
Authorization: Bearer <admin-token>
```

#### Get My Vehicles (User)
```http
GET /vehicles/my-vehicles
Authorization: Bearer <user-token>
```

#### Get Vehicle by ID
```http
GET /vehicles/:id
Authorization: Bearer <token>
```

#### Create Vehicle (Admin)
```http
POST /vehicles
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "name": "Tesla Model S",
  "vehicleNumber": "MH12XY1234",
  "assignedTo": "user-id-or-null",
  "status": "active"
}
```

#### Update Vehicle (Admin)
```http
PUT /vehicles/:id
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "name": "Updated Name",
  "vehicleNumber": "MH12XY1234",
  "assignedTo": "user-id",
  "status": "maintenance"
}
```

#### Delete Vehicle (Admin)
```http
DELETE /vehicles/:id
Authorization: Bearer <admin-token>
```

### Telemetry

#### Get Vehicle Telemetry
```http
GET /telemetry/:vehicleId
Authorization: Bearer <token>

Response:
{
  "success": true,
  "data": {
    "vehicleId": "vehicle-id",
    "speed": [20, 45, 60, ...],
    "battery": [85, 84, 83, ...],
    "temperature": [25, 26, 27, ...],
    "gps": {
      "lat": 18.52,
      "lng": 73.85
    },
    "lastUpdated": "2024-01-14T12:00:00.000Z"
  }
}
```

## 🏗️ Project Structure

```
vehicle-management-system/
├── backend/
│   ├── config/
│   │   └── db.js                 # Database configuration
│   ├── models/
│   │   ├── User.js               # User model with password hashing
│   │   └── Vehicle.js            # Vehicle model
│   ├── middleware/
│   │   ├── auth.js               # JWT authentication middleware
│   │   └── rbac.js               # Role-based access control
│   ├── routes/
│   │   ├── auth.js               # Authentication routes
│   │   ├── users.js              # User management routes
│   │   ├── vehicles.js           # Vehicle management routes
│   │   └── telemetry.js          # Telemetry data routes
│   ├── controllers/
│   │   ├── authController.js     # Auth logic
│   │   ├── userController.js     # User CRUD logic
│   │   ├── vehicleController.js  # Vehicle CRUD logic
│   │   └── telemetryController.js # Telemetry data generation
│   ├── utils/
│   │   └── validation.js         # Input validation utilities
│   ├── server.js                 # Express server entry point
│   ├── seed.js                   # Database seeding script
│   ├── package.json
│   └── .env
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Login.jsx          # Login page
    │   │   ├── ProtectedRoute.jsx # Route protection HOC
    │   │   ├── AdminDashboard.jsx # Admin dashboard
    │   │   ├── UserDashboard.jsx  # User dashboard
    │   │   └── Charts/
    │   │       ├── SpeedChart.jsx      # Speed visualization
    │   │       ├── BatteryGauge.jsx    # Battery gauge
    │   │       ├── TemperatureChart.jsx # Temperature chart
    │   │       └── MapView.jsx         # GPS map view
    │   ├── context/
    │   │   └── AuthContext.jsx    # Authentication state
    │   ├── services/
    │   │   └── api.js             # Axios API service
    │   ├── App.jsx                # Main app component
    │   ├── main.jsx               # React entry point
    │   └── index.css              # Global styles
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    └── .env
```

## 🔒 Security Features

- Password hashing using bcryptjs
- JWT token-based authentication
- Protected API routes with middleware
- Role-based access control
- Input validation and sanitization
- CORS configuration
- Secure token storage in localStorage

## 🎨 UI Features

- Modern, responsive design with Tailwind CSS
- Gradient backgrounds and smooth transitions
- Interactive data visualizations using Recharts
- Real-time battery gauge with color coding
- Loading states and error handling
- Clean table layouts for data management

## 🧪 Testing the Application

1. **Login as Admin:**
   - Email: admin@test.com
   - Password: admin123
   - You'll be redirected to the Admin Dashboard

2. **Admin Features:**
   - View all vehicles in a table
   - Add new vehicles
   - Assign vehicles to users
   - Delete vehicles
   - View telemetry data for any vehicle

3. **Login as User:**
   - Email: user@test.com
   - Password: user123
   - You'll be redirected to the User Dashboard

4. **User Features:**
   - View only assigned vehicles
   - View telemetry data for assigned vehicles
   - See vehicle status

## 📊 Data Visualization

The telemetry section displays:
- **Speed Chart:** Line chart showing speed variations over time
- **Battery Gauge:** Circular gauge with color-coded battery percentage
- **Temperature Chart:** Area chart showing temperature trends
- **GPS Map:** Location display with coordinates (placeholder for map integration)

## 🚧 Future Enhancements

- Real-time WebSocket updates for telemetry data
- Google Maps or Leaflet integration for GPS tracking
- Vehicle maintenance scheduling
- Notification system for alerts
- Export data to PDF/CSV
- Advanced analytics and reporting
- Mobile app version

## 📝 License

This project is created for educational purposes.

## 👨‍💻 Author

Created as a Full Stack Assignment demonstrating:
- Backend API development with Node.js/Express
- JWT authentication and RBAC
- Frontend development with React
- State management and routing
- Data visualization
- Full-stack integration

---

**Note:** This is a demonstration project. For production use, implement additional security measures, proper error logging, rate limiting, and comprehensive testing.
