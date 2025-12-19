const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const {
  createAttendance,
  getAttendance,
  getAllAttendance,
} = require('../controllers/attendanceController');

// All routes are protected
router.use(authMiddleware);

// POST /api/attendance
router.post('/', createAttendance);

// GET /api/attendance (all records with optional month/year filter)
router.get('/', getAllAttendance);

// GET /api/attendance/:employeeId/:month/:year
router.get('/:employeeId/:month/:year', getAttendance);

module.exports = router;

