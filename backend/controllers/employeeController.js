const Employee = require('../models/Employee');

// Create Employee
exports.createEmployee = async (req, res) => {
  try {
    const { name, employeeId, role, basicSalary, hra, allowance, taxRate } = req.body;

    // Validate required fields
    if (!name || !employeeId || !role || !basicSalary) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    // Check if employeeId already exists
    const existingEmployee = await Employee.findOne({ employeeId });
    if (existingEmployee) {
      return res.status(400).json({ message: 'Employee ID already exists' });
    }

    const employee = new Employee({
      name,
      employeeId,
      role,
      basicSalary,
      hra: hra || 0,
      allowance: allowance || 0,
      taxRate: taxRate || 10,
    });

    await employee.save();
    res.status(201).json(employee);
  } catch (error) {
    console.error('Create employee error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get All Employees
exports.getAllEmployees = async (req, res) => {
  try {
    const employees = await Employee.find().sort({ createdAt: -1 });
    res.json(employees);
  } catch (error) {
    console.error('Get employees error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get Single Employee
exports.getEmployeeById = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    res.json(employee);
  } catch (error) {
    console.error('Get employee error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update Employee
exports.updateEmployee = async (req, res) => {
  try {
    const { name, employeeId, role, basicSalary, hra, allowance, taxRate } = req.body;

    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    // Check if employeeId is being changed and if it already exists
    if (employeeId && employeeId !== employee.employeeId) {
      const existingEmployee = await Employee.findOne({ employeeId });
      if (existingEmployee) {
        return res.status(400).json({ message: 'Employee ID already exists' });
      }
    }

    // Update fields
    if (name) employee.name = name;
    if (employeeId) employee.employeeId = employeeId;
    if (role) employee.role = role;
    if (basicSalary !== undefined) employee.basicSalary = basicSalary;
    if (hra !== undefined) employee.hra = hra;
    if (allowance !== undefined) employee.allowance = allowance;
    if (taxRate !== undefined) employee.taxRate = taxRate;

    await employee.save();
    res.json(employee);
  } catch (error) {
    console.error('Update employee error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete Employee
exports.deleteEmployee = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    await Employee.findByIdAndDelete(req.params.id);
    res.json({ message: 'Employee deleted successfully' });
  } catch (error) {
    console.error('Delete employee error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

