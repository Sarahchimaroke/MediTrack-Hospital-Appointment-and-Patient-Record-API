const express = require('express');
const { getUsers, approveDoctor, removeUser } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/roleMiddleware');

const router = express.Router();

router.get('/', protect, adminOnly, getUsers);
router.put('/approve-doctor/:id', protect, adminOnly, approveDoctor);
router.delete('/:id', protect, adminOnly, removeUser);

module.exports = router;
