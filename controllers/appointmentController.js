const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');
const User = require('../models/User');

// @desc    Get appointments for current user
// @route   GET /api/appointments
// @access  Private
const getAppointments = async (req, res) => {
  try {
    let appointments;

    if (req.user.role === 'patient') {
      appointments = await Appointment.find({ patient: req.user.id })
        .populate('doctor', 'specialization')
        .populate('doctor.user', 'name email')
        .sort({ date: 1 });
    } else if (req.user.role === 'doctor') {
      const doctor = await Doctor.findOne({ user: req.user.id });
      appointments = await Appointment.find({ doctor: doctor._id })
        .populate('patient', 'name email')
        .sort({ date: 1 });
    } else {
     
      appointments = await Appointment.find({})
        .populate('doctor', 'specialization')
        .populate('doctor.user', 'name email')
        .populate('patient', 'name email')
        .sort({ date: 1 });
    }

    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single appointment
// @route   GET /api/appointments/:id
// @access  Private
const getAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id)
      .populate('doctor', 'specialization')
      .populate('doctor.user', 'name email')
      .populate('patient', 'name email');

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    
    if (req.user.role === 'patient' && appointment.patient.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    if (req.user.role === 'doctor') {
      const doctor = await Doctor.findOne({ user: req.user.id });
      if (appointment.doctor.toString() !== doctor._id.toString()) {
        return res.status(401).json({ message: 'Not authorized' });
      }
    }

    res.status(200).json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Book appointment
// @route   POST /api/appointments/book
// @access  Private/Patient
const bookAppointment = async (req, res) => {
  try {
    const { doctorId, date, time } = req.body;

   
    const doctor = await Doctor.findById(doctorId);
    if (!doctor || !doctor.isActive) {
      return res.status(404).json({ message: 'Doctor not found or inactive' });
    }

    
    const appointmentDate = new Date(date);
    if (appointmentDate <= new Date()) {
      return res.status(400).json({ message: 'Appointment date must be in the future' });
    }

    
    const dayOfWeek = appointmentDate.toLocaleLowerCase('en-US', { weekday: 'long' });
    if (!doctor.availableDays.includes(dayOfWeek)) {
      return res.status(400).json({ message: 'Doctor is not available on this day' });
    }

   
    const [hours, minutes] = time.split(':');
    const appointmentTime = parseInt(hours) * 60 + parseInt(minutes);
    const [startHours, startMinutes] = doctor.availableHours.start.split(':');
    const startTime = parseInt(startHours) * 60 + parseInt(startMinutes);
    const [endHours, endMinutes] = doctor.availableHours.end.split(':');
    const endTime = parseInt(endHours) * 60 + parseInt(endMinutes);

    if (appointmentTime < startTime || appointmentTime >= endTime) {
      return res.status(400).json({ message: 'Appointment time is outside doctor\'s available hours' });
    }

    
    const existingAppointment = await Appointment.findOne({
      doctor: doctorId,
      date,
      time,
      status: { $in: ['pending', 'approved'] }
    });

    if (existingAppointment) {
      return res.status(400).json({ message: 'Time slot already booked' });
    }

    const appointment = await Appointment.create({
      doctor: doctorId,
      patient: req.user.id,
      date,
      time,
    });

    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update appointment status
// @route   PUT /api/appointments/:id/status
// @access  Private/Doctor
const updateAppointmentStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!['approved', 'cancelled', 'completed'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

   
    const doctor = await Doctor.findOne({ user: req.user.id });
    if (appointment.doctor.toString() !== doctor._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    appointment.status = status;
    await appointment.save();

    res.status(200).json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Cancel appointment
// @route   PUT /api/appointments/:id/cancel
// @access  Private/Patient
const cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    
    if (appointment.patient.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

   
    if (appointment.status === 'completed') {
      return res.status(400).json({ message: 'Cannot cancel completed appointment' });
    }

    appointment.status = 'cancelled';
    await appointment.save();

    res.status(200).json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAppointments,
  getAppointment,
  bookAppointment,
  updateAppointmentStatus,
  cancelAppointment,
};
