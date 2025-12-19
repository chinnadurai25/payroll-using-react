const Payroll = require('../models/Payroll');
const Employee = require('../models/Employee');
const Attendance = require('../models/Attendance');

// Calculate Payroll
exports.calculatePayroll = async (req, res) => {
  try {
    const { employeeId, month, year } = req.body;

    // Validate input
    if (!employeeId || !month || !year) {
      return res.status(400).json({ message: 'Please provide employeeId, month, and year' });
    }

    // Get employee
    const employee = await Employee.findById(employeeId);
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    // Get attendance for the month
    const attendanceRecords = await Attendance.find({
      employeeId,
      month: parseInt(month),
      year: parseInt(year),
    });

    const workingDays = attendanceRecords.length;
    const presentDays = attendanceRecords.filter(a => a.status === 'present').length;
    const leaveDays = attendanceRecords.filter(a => a.status === 'leave').length;

    // Calculate earnings
    const totalEarnings = employee.basicSalary + employee.hra + employee.allowance;

    // Calculate PF (12% of basic salary)
    const pf = (employee.basicSalary * 12) / 100;

    // Calculate Tax (on total earnings - PF) * taxRate
    const taxableAmount = totalEarnings - pf;
    const tax = (taxableAmount * employee.taxRate) / 100;

    // Calculate Net Salary
    const netSalary = totalEarnings - pf - tax;

    // Create or update payroll record
    const payroll = await Payroll.findOneAndUpdate(
      { employeeId, month: parseInt(month), year: parseInt(year) },
      {
        employeeId,
        month: parseInt(month),
        year: parseInt(year),
        totalEarnings,
        pf,
        tax,
        netSalary,
        attendanceData: {
          workingDays,
          presentDays,
          leaveDays,
        },
      },
      { upsert: true, new: true }
    ).populate('employeeId', 'name employeeId role basicSalary hra allowance taxRate');

    res.json(payroll);
  } catch (error) {
    console.error('Calculate payroll error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get Payroll by ID
exports.getPayrollById = async (req, res) => {
  try {
    const payroll = await Payroll.findById(req.params.id)
      .populate('employeeId', 'name employeeId role basicSalary hra allowance taxRate');

    if (!payroll) {
      return res.status(404).json({ message: 'Payroll not found' });
    }

    res.json(payroll);
  } catch (error) {
    console.error('Get payroll error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get All Payrolls
exports.getAllPayrolls = async (req, res) => {
  try {
    const { month, year } = req.query;
    const query = {};

    if (month) query.month = parseInt(month);
    if (year) query.year = parseInt(year);

    const payrolls = await Payroll.find(query)
      .populate('employeeId', 'name employeeId role')
      .sort({ createdAt: -1 });

    res.json(payrolls);
  } catch (error) {
    console.error('Get all payrolls error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

