const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const {
  createEmployee,
  getAllEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
} = require('../controllers/employeeController');

// All routes are protected
router.use(authMiddleware);

// POST /api/employees
router.post('/', createEmployee);

// GET /api/employees
router.get('/', getAllEmployees);

// GET /api/employees/:id
router.get('/:id', getEmployeeById);

// PUT /api/employees/:id
router.put('/:id', updateEmployee);

// DELETE /api/employees/:id
router.delete('/:id', deleteEmployee);

module.exports = router;

