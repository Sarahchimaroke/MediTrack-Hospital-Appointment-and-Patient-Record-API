const { body, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

const validateRegister = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters'),
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long'),
  body('role')
    .optional()
    .isIn(['admin', 'doctor', 'patient'])
    .withMessage('Role must be admin, doctor, or patient'),
  handleValidationErrors,
];


const validateLogin = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('password')
    .notEmpty()
    .withMessage('Password is required'),
  handleValidationErrors,
];


const validateAppointment = [
  body('doctorId')
    .isMongoId()
    .withMessage('Invalid doctor ID'),
  body('date')
    .isISO8601()
    .withMessage('Invalid date format'),
  body('time')
    .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
    .withMessage('Invalid time format (HH:MM)'),
  handleValidationErrors,
];


const validateRecord = [
  body('patientId')
    .isMongoId()
    .withMessage('Invalid patient ID'),
  body('diagnosis')
    .trim()
    .isLength({ min: 1 })
    .withMessage('Diagnosis is required'),
  body('treatment')
    .trim()
    .isLength({ min: 1 })
    .withMessage('Treatment is required'),
  body('medications')
    .optional()
    .isArray()
    .withMessage('Medications must be an array'),
  body('notes')
    .optional()
    .trim(),
  handleValidationErrors,
];

module.exports = {
  validateRegister,
  validateLogin,
  validateAppointment,
  validateRecord,
};
