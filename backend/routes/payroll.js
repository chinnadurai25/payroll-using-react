const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const {
  calculatePayroll,
  getPayrollById,
  getAllPayrolls,
} = require('../controllers/payrollController');

// All routes are protected
router.use(authMiddleware);

// POST /api/payroll
router.post('/', calculatePayroll);

// GET /api/payroll (all payrolls with optional month/year filter)
router.get('/', getAllPayrolls);

// GET /api/payroll/:id
router.get('/:id', getPayrollById);

module.exports = router;

