const mongoose = require('mongoose');

const payrollSchema = new mongoose.Schema({
  employeeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Employee',
    required: true,
  },
  month: {
    type: Number,
    required: true,
    min: 1,
    max: 12,
  },
  year: {
    type: Number,
    required: true,
  },
  totalEarnings: {
    type: Number,
    required: true,
    min: 0,
  },
  pf: {
    type: Number,
    required: true,
    min: 0,
  },
  tax: {
    type: Number,
    required: true,
    min: 0,
  },
  netSalary: {
    type: Number,
    required: true,
    min: 0,
  },
  attendanceData: {
    workingDays: {
      type: Number,
      required: true,
    },
    presentDays: {
      type: Number,
      required: true,
    },
    leaveDays: {
      type: Number,
      required: true,
    },
  },
}, {
  timestamps: true,
});

// Compound index to prevent duplicate payroll records
payrollSchema.index({ employeeId: 1, month: 1, year: 1 }, { unique: true });

module.exports = mongoose.model('Payroll', payrollSchema);

