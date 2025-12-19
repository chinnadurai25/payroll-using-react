import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getPayslip } from '../services/api';
import jsPDF from 'jspdf';
import './Payslip.css';

const Payslip = () => {
  const { id } = useParams();
  const [payslip, setPayslip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadPayslip();
  }, [id]);

  const loadPayslip = async () => {
    try {
      setLoading(true);
      const response = await getPayslip(id);
      setPayslip(response.data);
    } catch (err) {
      setError('Failed to load payslip');
    } finally {
      setLoading(false);
    }
  };

  const downloadPDF = () => {
    if (!payslip) return;

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    let yPos = margin;

    // Header
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text('PAYSLIP', pageWidth / 2, yPos, { align: 'center' });
    yPos += 10;

    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.text(`Period: ${payslip.period.monthName} ${payslip.period.year}`, pageWidth / 2, yPos, { align: 'center' });
    yPos += 15;

    // Employee Information
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('Employee Information', margin, yPos);
    yPos += 8;

    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.text(`Name: ${payslip.employee.name}`, margin, yPos);
    yPos += 6;
    doc.text(`Employee ID: ${payslip.employee.employeeId}`, margin, yPos);
    yPos += 6;
    doc.text(`Role: ${payslip.employee.role}`, margin, yPos);
    yPos += 15;

    // Earnings
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('Earnings', margin, yPos);
    yPos += 8;

    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    const earningsX = pageWidth - margin;
    doc.text(`Basic Salary:`, margin, yPos);
    doc.text(`₹${payslip.earnings.basicSalary.toLocaleString()}`, earningsX, yPos, { align: 'right' });
    yPos += 6;
    doc.text(`HRA:`, margin, yPos);
    doc.text(`₹${payslip.earnings.hra.toLocaleString()}`, earningsX, yPos, { align: 'right' });
    yPos += 6;
    doc.text(`Allowance:`, margin, yPos);
    doc.text(`₹${payslip.earnings.allowance.toLocaleString()}`, earningsX, yPos, { align: 'right' });
    yPos += 6;
    doc.setFont('helvetica', 'bold');
    doc.text(`Total Earnings:`, margin, yPos);
    doc.text(`₹${payslip.earnings.totalEarnings.toLocaleString()}`, earningsX, yPos, { align: 'right' });
    yPos += 15;

    // Deductions
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('Deductions', margin, yPos);
    yPos += 8;

    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.text(`PF:`, margin, yPos);
    doc.text(`₹${payslip.deductions.pf.toLocaleString()}`, earningsX, yPos, { align: 'right' });
    yPos += 6;
    doc.text(`Tax:`, margin, yPos);
    doc.text(`₹${payslip.deductions.tax.toLocaleString()}`, earningsX, yPos, { align: 'right' });
    yPos += 6;
    doc.setFont('helvetica', 'bold');
    doc.text(`Total Deductions:`, margin, yPos);
    doc.text(`₹${payslip.deductions.totalDeductions.toLocaleString()}`, earningsX, yPos, { align: 'right' });
    yPos += 15;

    // Attendance
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('Attendance Summary', margin, yPos);
    yPos += 8;

    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.text(`Working Days: ${payslip.attendance.workingDays}`, margin, yPos);
    yPos += 6;
    doc.text(`Present Days: ${payslip.attendance.presentDays}`, margin, yPos);
    yPos += 6;
    doc.text(`Leave Days: ${payslip.attendance.leaveDays}`, margin, yPos);
    yPos += 15;

    // Net Salary
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('Net Salary', margin, yPos);
    yPos += 8;
    doc.setFontSize(20);
    doc.text(`₹${payslip.netSalary.toLocaleString()}`, margin, yPos);

    // Footer
    yPos = doc.internal.pageSize.getHeight() - 20;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'italic');
    doc.text('This is a computer-generated payslip.', pageWidth / 2, yPos, { align: 'center' });

    // Save PDF
    doc.save(`Payslip_${payslip.employee.employeeId}_${payslip.period.monthName}_${payslip.period.year}.pdf`);
  };

  if (loading) {
    return <div className="loading">Loading payslip...</div>;
  }

  if (error || !payslip) {
    return <div className="error-message">{error || 'Payslip not found'}</div>;
  }

  return (
    <div className="payslip">
      <div className="payslip-header">
        <h2>Payslip</h2>
        <button onClick={downloadPDF} className="btn-download">
          Download PDF
        </button>
      </div>

      <div className="payslip-content">
        <div className="payslip-header-info">
          <h1>PAYSLIP</h1>
          <p className="period">
            {payslip.period.monthName} {payslip.period.year}
          </p>
        </div>

        <div className="payslip-section">
          <h3>Employee Information</h3>
          <div className="info-grid">
            <div className="info-item">
              <span className="label">Name:</span>
              <span className="value">{payslip.employee.name}</span>
            </div>
            <div className="info-item">
              <span className="label">Employee ID:</span>
              <span className="value">{payslip.employee.employeeId}</span>
            </div>
            <div className="info-item">
              <span className="label">Role:</span>
              <span className="value">{payslip.employee.role}</span>
            </div>
          </div>
        </div>

        <div className="payslip-section earnings-section">
          <h3>Earnings</h3>
          <div className="info-grid">
            <div className="info-item">
              <span className="label">Basic Salary:</span>
              <span className="value">₹{payslip.earnings.basicSalary.toLocaleString()}</span>
            </div>
            <div className="info-item">
              <span className="label">HRA:</span>
              <span className="value">₹{payslip.earnings.hra.toLocaleString()}</span>
            </div>
            <div className="info-item">
              <span className="label">Allowance:</span>
              <span className="value">₹{payslip.earnings.allowance.toLocaleString()}</span>
            </div>
            <div className="info-item total">
              <span className="label">Total Earnings:</span>
              <span className="value">₹{payslip.earnings.totalEarnings.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className="payslip-section deductions-section">
          <h3>Deductions</h3>
          <div className="info-grid">
            <div className="info-item">
              <span className="label">PF:</span>
              <span className="value">₹{payslip.deductions.pf.toLocaleString()}</span>
            </div>
            <div className="info-item">
              <span className="label">Tax:</span>
              <span className="value">₹{payslip.deductions.tax.toLocaleString()}</span>
            </div>
            <div className="info-item total">
              <span className="label">Total Deductions:</span>
              <span className="value">₹{payslip.deductions.totalDeductions.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className="payslip-section attendance-section">
          <h3>Attendance Summary</h3>
          <div className="info-grid">
            <div className="info-item">
              <span className="label">Working Days:</span>
              <span className="value">{payslip.attendance.workingDays}</span>
            </div>
            <div className="info-item">
              <span className="label">Present Days:</span>
              <span className="value">{payslip.attendance.presentDays}</span>
            </div>
            <div className="info-item">
              <span className="label">Leave Days:</span>
              <span className="value">{payslip.attendance.leaveDays}</span>
            </div>
          </div>
        </div>

        <div className="payslip-section net-salary-section">
          <h3>Net Salary</h3>
          <div className="net-amount">
            ₹{payslip.netSalary.toLocaleString()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payslip;

