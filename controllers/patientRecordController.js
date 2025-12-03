const PatientRecord = require('../models/PatientRecord');
const Doctor = require('../models/Doctor');
const User = require('../models/User');

// @desc    Create patient record
// @route   POST /api/records
// @access  Private/Doctor
const createRecord = async (req, res) => {
  try {
    const { patientId, diagnosis, treatment, medications, notes } = req.body;

  
    const doctor = await Doctor.findOne({ user: req.user.id });
    if (!doctor) {
      return res.status(404).json({ message: 'Doctor profile not found' });
    }

   
    const patient = await User.findById(patientId);
    if (!patient || patient.role !== 'patient') {
      return res.status(404).json({ message: 'Patient not found' });
    }

    const record = await PatientRecord.create({
      patient: patientId,
      doctor: doctor._id,
      diagnosis,
      treatment,
      medications,
      notes,
    });

    res.status(201).json(record);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update patient record
// @route   PUT /api/records/:id
// @access  Private/Doctor
const updateRecord = async (req, res) => {
  try {
    const { diagnosis, treatment, medications, notes } = req.body;

    const record = await PatientRecord.findById(req.params.id);

    if (!record) {
      return res.status(404).json({ message: 'Record not found' });
    }

   
    const doctor = await Doctor.findOne({ user: req.user.id });
    if (record.doctor.toString() !== doctor._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    record.diagnosis = diagnosis || record.diagnosis;
    record.treatment = treatment || record.treatment;
    record.medications = medications || record.medications;
    record.notes = notes || record.notes;
    record.updatedAt = Date.now();

    await record.save();

    res.status(200).json(record);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get patient's records
// @route   GET /api/records
// @access  Private
const getRecords = async (req, res) => {
  try {
    let records;

    if (req.user.role === 'patient') {
      records = await PatientRecord.find({ patient: req.user.id })
        .populate('doctor', 'specialization')
        .populate('doctor.user', 'name email')
        .sort({ createdAt: -1 });
    } else if (req.user.role === 'doctor') {
      const doctor = await Doctor.findOne({ user: req.user.id });
      records = await PatientRecord.find({ doctor: doctor._id })
        .populate('patient', 'name email')
        .sort({ createdAt: -1 });
    } else {
      // Admin can see all
      records = await PatientRecord.find({})
        .populate('doctor', 'specialization')
        .populate('doctor.user', 'name email')
        .populate('patient', 'name email')
        .sort({ createdAt: -1 });
    }

    res.status(200).json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single record
// @route   GET /api/records/:id
// @access  Private
const getRecord = async (req, res) => {
  try {
    const record = await PatientRecord.findById(req.params.id)
      .populate('doctor', 'specialization')
      .populate('doctor.user', 'name email')
      .populate('patient', 'name email');

    if (!record) {
      return res.status(404).json({ message: 'Record not found' });
    }

   
    if (req.user.role === 'patient' && record.patient.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    if (req.user.role === 'doctor') {
      const doctor = await Doctor.findOne({ user: req.user.id });
      if (record.doctor.toString() !== doctor._id.toString()) {
        return res.status(401).json({ message: 'Not authorized' });
      }
    }

    res.status(200).json(record);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createRecord,
  updateRecord,
  getRecords,
  getRecord,
};
