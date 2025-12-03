const express = require('express');
const { getDoctors, getDoctorProfile, updateDoctorProfile, getDoctorAppointments } = require('../controllers/doctorController');
const { protect } = require('../middleware/authMiddleware');
const { doctorOnly } = require('../middleware/roleMiddleware');

const router = express.Router();

router.get('/', protect, getDoctors);
router.get('/profile', protect, doctorOnly, getDoctorProfile);
router.put('/profile', protect, doctorOnly, updateDoctorProfile);
router.get('/appointments', protect, doctorOnly, getDoctorAppointments);

module.exports = router;
