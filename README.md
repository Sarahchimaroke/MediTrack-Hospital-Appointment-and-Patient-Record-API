# MediTrack Hospital Appointment & Patient Record API

A comprehensive REST API for managing hospital appointments and patient records, built with Node.js, Express, and MongoDB.

## Features

### 👤 User Management
- User registration (Patient, Doctor, Admin)
- JWT-based authentication
- Role-based access control

### 🩺 Doctor Management
- Doctor profiles with specialization and experience
- Admin approval system for doctors
- Doctor availability management

### 📅 Appointment System
- Patients can book appointments
- Doctors can accept/decline appointments
- Appointment status tracking (pending, approved, cancelled, completed)

### 📝 Patient Medical Records
- Doctors can create and update patient records
- Patients can view their own records
- Secure access control

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: BCrypt
- **Validation**: Express Validator
- **Environment**: Dotenv

## Project Structure

```
meditrack-api/
├── config/
│   └── database.js          # Database connection
├── controllers/
│   ├── authController.js    # Authentication logic
│   ├── userController.js    # User management
│   ├── doctorController.js  # Doctor operations
│   ├── appointmentController.js  # Appointment management
│   └── patientRecordController.js  # Medical records
├── middleware/
│   ├── authMiddleware.js    # JWT authentication
│   └── roleMiddleware.js    # Role-based access
├── models/
│   ├── User.js              # User schema
│   ├── Doctor.js            # Doctor schema
│   ├── Appointment.js       # Appointment schema
│   └── PatientRecord.js     # Patient record schema
├── routes/
│   ├── authRoutes.js        # Auth endpoints
│   ├── userRoutes.js        # User endpoints
│   ├── doctorRoutes.js      # Doctor endpoints
│   ├── appointmentRoutes.js # Appointment endpoints
│   └── patientRecordRoutes.js # Record endpoints
├── utils/
│   └── validators.js        # Input validation
├── scripts/
│   └── seed.js              # Database seeding
├── server.js                # Main server file
├── package.json
├── .env                     # Environment variables
└── README.md
```

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables in `.env` file
4. Start MongoDB
5. Seed the database:
   ```bash
   npm run seed
   ```
6. Start the server:
   ```bash
   npm run dev
   ```

## Environment Variables

Create a `.env` file in the root directory:

```
MONGO_URI=mongodb://localhost:27017/meditrack
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
ADMIN_EMAIL=admin@meditrack.com
ADMIN_PASSWORD=admin123
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user (Protected)

### Users (Admin Only)
- `GET /api/users` - Get all users
- `PUT /api/users/approve-doctor/:id` - Approve doctor account
- `DELETE /api/users/:id` - Remove user

### Doctors
- `GET /api/doctors` - Get all active doctors
- `GET /api/doctors/profile` - Get doctor profile (Doctor only)
- `PUT /api/doctors/profile` - Update doctor profile (Doctor only)
- `GET /api/doctors/appointments` - Get doctor's appointments (Doctor only)

### Appointments
- `GET /api/appointments` - Get user's appointments
- `GET /api/appointments/:id` - Get single appointment
- `POST /api/appointments/book` - Book appointment (Patient only)
- `PUT /api/appointments/:id/status` - Update appointment status (Doctor only)
- `PUT /api/appointments/:id/cancel` - Cancel appointment (Patient only)

### Patient Records
- `GET /api/records` - Get records (Patient: own, Doctor: patients', Admin: all)
- `GET /api/records/:id` - Get single record
- `POST /api/records` - Create record (Doctor only)
- `PUT /api/records/:id` - Update record (Doctor only)

## Request/Response Examples

### Register User
```json
POST /api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "patient"
}
```

### Book Appointment
```json
POST /api/appointments/book
{
  "doctorId": "60d5ecb74b24c72b8c8b4567",
  "date": "2023-12-25",
  "time": "10:00"
}
```

### Create Patient Record
```json
POST /api/records
{
  "patientId": "60d5ecb74b24c72b8c8b4568",
  "diagnosis": "Common Cold",
  "treatment": "Rest and fluids",
  "medications": ["Paracetamol", "Vitamin C"],
  "notes": "Patient should rest for 3 days"
}
```

## Security

- JWT authentication for all protected routes
- Password hashing with BCrypt
- Role-based access control (Admin, Doctor, Patient)
- Input validation and sanitization
- CORS enabled for cross-origin requests

## Development

Run in development mode:
```bash
npm run dev
```

Run tests:
```bash
npm test
```

## License

MIT License

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request
