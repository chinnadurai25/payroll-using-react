const Attendance = require('../models/Attendance');
const Employee = require('../models/Employee');

// Create/Update Attendance
exports.createAttendance = async (req, res) => {
  try {
    const { employeeId, date, status } = req.body;

    // Validate input
    if (!employeeId || !date || !status) {
      return res.status(400).json({ message: 'Please provide employeeId, date, and status' });
    }

    // Validate status
    if (!['present', 'absent', 'leave'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status. Must be present, absent, or leave' });
    }

    // Check if employee exists
    const employee = await Employee.findById(employeeId);
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    const attendanceDate = new Date(date);
    const month = attendanceDate.getMonth() + 1;
    const year = attendanceDate.getFullYear();

    // Create or update attendance record
    const attendance = await Attendance.findOneAndUpdate(
      { employeeId, date: attendanceDate },
      {
        employeeId,
        date: attendanceDate,
        status,
        month,
        year,
      },
      { upsert: true, new: true }
    ).populate('employeeId', 'name employeeId');

    res.json(attendance);
  } catch (error) {
    console.error('Create attendance error:', error);
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Attendance record already exists for this date' });
    }
    res.status(500).json({ message: 'Server error' });
  }
};

// Get Attendance for Employee/Month/Year
exports.getAttendance = async (req, res) => {
  try {
    const { employeeId, month, year } = req.params;

    const attendanceRecords = await Attendance.find({
      employeeId,
      month: parseInt(month),
      year: parseInt(year),
    }).sort({ date: 1 }).populate('employeeId', 'name employeeId');

    // Calculate summary
    const workingDays = attendanceRecords.length;
    const presentDays = attendanceRecords.filter(a => a.status === 'present').length;
    const leaveDays = attendanceRecords.filter(a => a.status === 'leave').length;
    const absentDays = attendanceRecords.filter(a => a.status === 'absent').length;

    res.json({
      records: attendanceRecords,
      summary: {
        workingDays,
        presentDays,
        leaveDays,
        absentDays,
      },
    });
  } catch (error) {
    console.error('Get attendance error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get All Attendance Records (for calendar view)
exports.getAllAttendance = async (req, res) => {
  try {
    const { month, year } = req.query;

    const query = {};
    if (month) query.month = parseInt(month);
    if (year) query.year = parseInt(year);

    const attendanceRecords = await Attendance.find(query)
      .populate('employeeId', 'name employeeId')
      .sort({ date: 1 });

    res.json(attendanceRecords);
  } catch (error) {
    console.error('Get all attendance error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

