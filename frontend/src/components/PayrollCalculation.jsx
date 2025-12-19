import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getEmployees, calculatePayroll } from '../services/api';
import './PayrollCalculation.css';

const PayrollCalculation = () => {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [payroll, setPayroll] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    try {
      const response = await getEmployees();
      setEmployees(response.data);
      if (response.data.length > 0 && !selectedEmployee) {
        setSelectedEmployee(response.data[0]._id);
      }
    } catch (err) {
      setError('Failed to load employees');
    }
  };

  const handleCalculate = async () => {
    if (!selectedEmployee) {
      setError('Please select an employee');
      return;
    }

    try {
      setLoading(true);
      setError('');
      const response = await calculatePayroll({
        employeeId: selectedEmployee,
        month: selectedMonth,
        year: selectedYear,
      });
      setPayroll(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to calculate payroll');
    } finally {
      setLoading(false);
    }
  };

  const handleViewPayslip = () => {
    if (payroll) {
      navigate(`/dashboard/payslip/${payroll._id}`);
    }
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  return (
    <div className="payroll-calculation">
      <div className="page-header">
        <h2>Payroll Calculation</h2>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="payroll-controls">
        <div className="control-group">
          <label>Employee</label>
          <select
            value={selectedEmployee}
            onChange={(e) => setSelectedEmployee(e.target.value)}
          >
            <option value="">Select Employee</option>
            {employees.map((emp) => (
              <option key={emp._id} value={emp._id}>
                {emp.name} ({emp.employeeId})
              </option>
            ))}
          </select>
        </div>
        <div className="control-group">
          <label>Month</label>
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
          >
            {monthNames.map((name, index) => (
              <option key={index} value={index + 1}>
                {name}
              </option>
            ))}
          </select>
        </div>
        <div className="control-group">
          <label>Year</label>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(parseInt(e.target.value))}
          >
            {Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - 2 + i).map(
              (year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              )
            )}
          </select>
        </div>
        <div className="control-group">
          <button onClick={handleCalculate} className="btn-calculate" disabled={loading}>
            {loading ? 'Calculating...' : 'Calculate Payroll'}
          </button>
        </div>
      </div>

      {payroll && (
        <div className="payroll-result">
          <div className="result-header">
            <h3>Payroll Details - {monthNames[selectedMonth - 1]} {selectedYear}</h3>
            <button onClick={handleViewPayslip} className="btn-payslip">
              View Payslip
            </button>
          </div>

          <div className="payroll-sections">
            <div className="section">
              <h4>Employee Information</h4>
              <div className="info-row">
                <span>Name:</span>
                <span>{payroll.employeeId.name}</span>
              </div>
              <div className="info-row">
                <span>Employee ID:</span>
                <span>{payroll.employeeId.employeeId}</span>
              </div>
              <div className="info-row">
                <span>Role:</span>
                <span>{payroll.employeeId.role}</span>
              </div>
            </div>

            <div className="section earnings">
              <h4>Earnings</h4>
              <div className="info-row">
                <span>Basic Salary:</span>
                <span>₹{payroll.employeeId.basicSalary.toLocaleString()}</span>
              </div>
              <div className="info-row">
                <span>HRA:</span>
                <span>₹{payroll.employeeId.hra.toLocaleString()}</span>
              </div>
              <div className="info-row">
                <span>Allowance:</span>
                <span>₹{payroll.employeeId.allowance.toLocaleString()}</span>
              </div>
              <div className="info-row total">
                <span>Total Earnings:</span>
                <span>₹{payroll.totalEarnings.toLocaleString()}</span>
              </div>
            </div>

            <div className="section deductions">
              <h4>Deductions</h4>
              <div className="info-row">
                <span>PF (12% of Basic):</span>
                <span>₹{payroll.pf.toLocaleString()}</span>
              </div>
              <div className="info-row">
                <span>Tax ({payroll.employeeId.taxRate}%):</span>
                <span>₹{payroll.tax.toLocaleString()}</span>
              </div>
              <div className="info-row total">
                <span>Total Deductions:</span>
                <span>₹{(payroll.pf + payroll.tax).toLocaleString()}</span>
              </div>
            </div>

            <div className="section attendance-info">
              <h4>Attendance Summary</h4>
              <div className="info-row">
                <span>Working Days:</span>
                <span>{payroll.attendanceData.workingDays}</span>
              </div>
              <div className="info-row">
                <span>Present Days:</span>
                <span>{payroll.attendanceData.presentDays}</span>
              </div>
              <div className="info-row">
                <span>Leave Days:</span>
                <span>{payroll.attendanceData.leaveDays}</span>
              </div>
            </div>

            <div className="section net-salary">
              <h4>Net Salary</h4>
              <div className="net-amount">
                ₹{payroll.netSalary.toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PayrollCalculation;

