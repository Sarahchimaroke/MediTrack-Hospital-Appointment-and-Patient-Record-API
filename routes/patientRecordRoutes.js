const express = require('express');
const { createRecord, updateRecord, getRecords, getRecord } = require('../controllers/patientRecordController');
const { protect } = require('../middleware/authMiddleware');
const { doctorOnly } = require('../middleware/roleMiddleware');

const router = express.Router();

router.get('/', protect, getRecords);
router.get('/:id', protect, getRecord);
router.post('/', protect, doctorOnly, createRecord);
router.put('/:id', protect, doctorOnly, updateRecord);

module.exports = router;
