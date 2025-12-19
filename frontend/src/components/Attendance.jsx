import React, { useState, useEffect } from 'react';
import { getEmployees, createAttendance, getAllAttendance } from '../services/api';
import './Attendance.css';

const Attendance = () => {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [calendar, setCalendar] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadEmployees();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (selectedEmployee && selectedMonth && selectedYear) {
      loadAttendance();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedEmployee, selectedMonth, selectedYear]);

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

  const loadAttendance = async () => {
    try {
      setLoading(true);
      const response = await getAllAttendance(selectedMonth, selectedYear);
      const records = response.data.filter(
        (r) => r.employeeId._id === selectedEmployee || r.employeeId === selectedEmployee
      );
      setAttendanceRecords(records);
      generateCalendar(records); // Pass records directly
    } catch (err) {
      setError('Failed to load attendance');
    } finally {
      setLoading(false);
    }
  };

  const generateCalendar = (records = attendanceRecords) => {
    const year = selectedYear;
    const month = selectedMonth - 1;
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];

    // Empty cells for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      // Use local YYYY-MM-DD format to avoid timezone shifts from toISOString()
      const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

      // Use the 'records' argument instead of 'attendanceRecords' state
      const record = records.find((r) => {
        const recordDate = new Date(r.date);
        const recordDateStr = `${recordDate.getFullYear()}-${String(recordDate.getMonth() + 1).padStart(2, '0')}-${String(recordDate.getDate()).padStart(2, '0')}`;
        return recordDateStr === dateStr;
      });

      days.push({
        day,
        date: dateStr,
        status: record ? record.status : null,
        recordId: record ? record._id : null,
      });
    }

    setCalendar(days);
  };

  const handleStatusChange = async (date, status) => {
    // Optimistic Update
    const updatedRecords = [...attendanceRecords];
    const recordIndex = updatedRecords.findIndex((r) => {
      const recordDate = new Date(r.date);
      const recordDateStr = `${recordDate.getFullYear()}-${String(recordDate.getMonth() + 1).padStart(2, '0')}-${String(recordDate.getDate()).padStart(2, '0')}`;
      return recordDateStr === date;
    });

    if (recordIndex >= 0) {
      updatedRecords[recordIndex].status = status;
    } else {
      updatedRecords.push({
        date,
        status,
        employeeId: { _id: selectedEmployee }, // Mock logic for display
      });
    }

    setAttendanceRecords(updatedRecords);

    // Update calendar immediately
    // Ideally we should make generateCalendar pure or use useMemo, but for now we manually call it with new records
    // Since generateCalendar reads from state 'attendanceRecords', we can't just call it here because state hasn't updated yet.
    // We need to modify generateCalendar to accept records or pass them.
    // A better quick fix for this "reload fast" request:

    // 1. Update local calendar state directly for instant feedback.
    setCalendar(prevCalendar => prevCalendar.map(day => {
      if (day && day.date === date) {
        return { ...day, status };
      }
      return day;
    }));

    try {
      await createAttendance({
        employeeId: selectedEmployee,
        date,
        status,
      });
      // No need to reloadAttendance() completely, saving bandwidth and time
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update attendance');
      // Revert on failure (optional, but good practice)
      loadAttendance();
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'present':
        return '#4caf50';
      case 'absent':
        return '#f44336';
      case 'leave':
        return '#ff9800';
      default:
        return '#e0e0e0';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'present':
        return 'P';
      case 'absent':
        return 'A';
      case 'leave':
        return 'L';
      default:
        return '';
    }
  };

  const calculateSummary = () => {
    const present = attendanceRecords.filter((r) => r.status === 'present').length;
    const absent = attendanceRecords.filter((r) => r.status === 'absent').length;
    const leave = attendanceRecords.filter((r) => r.status === 'leave').length;
    const workingDays = attendanceRecords.length;

    return { present, absent, leave, workingDays };
  };

  const summary = calculateSummary();
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  return (
    <div className="attendance">
      <div className="page-header">
        <h2>Attendance Management</h2>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="attendance-controls">
        <div className="control-group">
          <label>Employee</label>
          <select
            value={selectedEmployee}
            onChange={(e) => setSelectedEmployee(e.target.value)}
          >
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
      </div>

      <div className="attendance-summary">
        <div className="summary-card">
          <h3>Working Days</h3>
          <p>{summary.workingDays}</p>
        </div>
        <div className="summary-card present">
          <h3>Present</h3>
          <p>{summary.present}</p>
        </div>
        <div className="summary-card absent">
          <h3>Absent</h3>
          <p>{summary.absent}</p>
        </div>
        <div className="summary-card leave">
          <h3>Leave (LOP)</h3>
          <p>{summary.leave}</p>
        </div>
      </div>

      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <div className="calendar-container">
          <h3>{monthNames[selectedMonth - 1]} {selectedYear}</h3>
          <div className="calendar">
            <div className="calendar-header">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <div key={day} className="calendar-day-header">
                  {day}
                </div>
              ))}
            </div>
            <div className="calendar-body">
              {calendar.map((dayData, index) => {
                if (dayData === null) {
                  return <div key={index} className="calendar-day empty"></div>;
                }
                return (
                  <div
                    key={index}
                    className="calendar-day"
                    style={{
                      backgroundColor: getStatusColor(dayData.status),
                      color: dayData.status ? 'white' : '#333',
                    }}
                  >
                    <div className="day-number">{dayData.day}</div>
                    <div className="day-status">{getStatusLabel(dayData.status)}</div>
                    <div className="day-actions">
                      <div className="radio-group">
                        <label className={`radio-label ${dayData.status === 'present' ? 'selected' : ''}`}>
                          <input
                            type="radio"
                            name={`status-${dayData.date}`}
                            value="present"
                            checked={dayData.status === 'present'}
                            onChange={() => handleStatusChange(dayData.date, 'present')}
                            onClick={(e) => e.stopPropagation()}
                          />
                          P
                        </label>
                        <label className={`radio-label ${dayData.status === 'absent' ? 'selected' : ''}`}>
                          <input
                            type="radio"
                            name={`status-${dayData.date}`}
                            value="absent"
                            checked={dayData.status === 'absent'}
                            onChange={() => handleStatusChange(dayData.date, 'absent')}
                            onClick={(e) => e.stopPropagation()}
                          />
                          A
                        </label>
                        <label className={`radio-label ${dayData.status === 'leave' ? 'selected' : ''}`}>
                          <input
                            type="radio"
                            name={`status-${dayData.date}`}
                            value="leave"
                            checked={dayData.status === 'leave'}
                            onChange={() => handleStatusChange(dayData.date, 'leave')}
                            onClick={(e) => e.stopPropagation()}
                          />
                          L
                        </label>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="legend">
            <div className="legend-item">
              <div className="legend-color" style={{ backgroundColor: '#4caf50' }}></div>
              <span>Present</span>
            </div>
            <div className="legend-item">
              <div className="legend-color" style={{ backgroundColor: '#f44336' }}></div>
              <span>Absent</span>
            </div>
            <div className="legend-item">
              <div className="legend-color" style={{ backgroundColor: '#ff9800' }}></div>
              <span>Leave</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Attendance;

