const express = require('express');
const { getAppointments, getAppointment, bookAppointment, updateAppointmentStatus, cancelAppointment } = require('../controllers/appointmentController');
const { protect } = require('../middleware/authMiddleware');
const { patientOnly, doctorOnly } = require('../middleware/roleMiddleware');

const router = express.Router();

router.get('/', protect, getAppointments);
router.get('/:id', protect, getAppointment);
router.post('/book', protect, patientOnly, bookAppointment);
router.put('/:id/status', protect, doctorOnly, updateAppointmentStatus);
router.put('/:id/cancel', protect, patientOnly, cancelAppointment);

module.exports = router;
