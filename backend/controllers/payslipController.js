const Payroll = require('../models/Payroll');

// Get Payslip Data
exports.getPayslip = async (req, res) => {
  try {
    const payroll = await Payroll.findById(req.params.id)
      .populate('employeeId', 'name employeeId role basicSalary hra allowance taxRate');

    if (!payroll) {
      return res.status(404).json({ message: 'Payslip not found' });
    }

    // Format payslip data
    const payslip = {
      id: payroll._id,
      employee: {
        name: payroll.employeeId.name,
        employeeId: payroll.employeeId.employeeId,
        role: payroll.employeeId.role,
      },
      period: {
        month: payroll.month,
        year: payroll.year,
        monthName: new Date(payroll.year, payroll.month - 1).toLocaleString('default', { month: 'long' }),
      },
      earnings: {
        basicSalary: payroll.employeeId.basicSalary,
        hra: payroll.employeeId.hra,
        allowance: payroll.employeeId.allowance,
        totalEarnings: payroll.totalEarnings,
      },
      deductions: {
        pf: payroll.pf,
        tax: payroll.tax,
        totalDeductions: payroll.pf + payroll.tax,
      },
      netSalary: payroll.netSalary,
      attendance: payroll.attendanceData,
    };

    res.json(payslip);
  } catch (error) {
    console.error('Get payslip error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

