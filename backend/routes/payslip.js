const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const { getPayslip } = require('../controllers/payslipController');

// All routes are protected
router.use(authMiddleware);

// GET /api/payslip/:id
router.get('/:id', getPayslip);

module.exports = router;

