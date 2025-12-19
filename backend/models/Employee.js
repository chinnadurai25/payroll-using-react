const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  employeeId: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  role: {
    type: String,
    required: true,
    trim: true,
  },
  basicSalary: {
    type: Number,
    required: true,
    min: 0,
  },
  hra: {
    type: Number,
    required: true,
    min: 0,
    default: 0,
  },
  allowance: {
    type: Number,
    required: true,
    min: 0,
    default: 0,
  },
  taxRate: {
    type: Number,
    required: true,
    min: 0,
    max: 100,
    default: 10, // Default tax rate percentage
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Employee', employeeSchema);

