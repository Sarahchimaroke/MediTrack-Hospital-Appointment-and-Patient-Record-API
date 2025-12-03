const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Doctor = require('../models/Doctor');


dotenv.config();


mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const seedData = async () => {
  try {
   
    await User.deleteMany();
    await Doctor.deleteMany();

   
    const adminPassword = process.env.ADMIN_PASSWORD;
    const salt = await require('bcryptjs').genSalt(10);
    const hashedPassword = await require('bcryptjs').hash(adminPassword, salt);

    const admin = await User.create({
      name: 'Admin User',
      email: process.env.ADMIN_EMAIL,
      password: hashedPassword,
      role: 'admin',
    });

    console.log('Admin user created:', admin.email);


    const doctorsData = [
      {
        name: 'Dr. John Smith',
        email: 'john.smith@meditrack.com',
        password: 'doctor123',
        specialization: 'Cardiology',
        experience: 10,
        availableDays: ['monday', 'wednesday', 'friday'],
        availableHours: { start: '09:00', end: '17:00' },
      },
      {
        name: 'Dr. Sarah Johnson',
        email: 'sarah.johnson@meditrack.com',
        password: 'doctor123',
        specialization: 'Dermatology',
        experience: 8,
        availableDays: ['tuesday', 'thursday', 'saturday'],
        availableHours: { start: '10:00', end: '18:00' },
      },
      {
        name: 'Dr. Michael Brown',
        email: 'michael.brown@meditrack.com',
        password: 'doctor123',
        specialization: 'Orthopedics',
        experience: 12,
        availableDays: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'],
        availableHours: { start: '08:00', end: '16:00' },
      },
    ];

    for (const docData of doctorsData) {
      const hashedDocPassword = await require('bcryptjs').hash(docData.password, salt);

      const user = await User.create({
        name: docData.name,
        email: docData.email,
        password: hashedDocPassword,
        role: 'doctor',
      });

      const doctor = await Doctor.create({
        user: user._id,
        specialization: docData.specialization,
        experience: docData.experience,
        availableDays: docData.availableDays,
        availableHours: docData.availableHours,
        isActive: true,
      });

      console.log('Doctor created:', user.email, '-', docData.specialization);
    }

    console.log('Database seeded successfully!');
    process.exit();
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedData();
