import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

// Create axios instance
const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const login = (username, password) => {
  return api.post('/auth/login', { username, password });
};

export const register = (username, password, role) => {
  return api.post('/auth/register', { username, password, role });
};

// Employee API
export const getEmployees = () => {
  return api.get('/employees');
};

export const getEmployeeById = (id) => {
  return api.get(`/employees/${id}`);
};

export const createEmployee = (employeeData) => {
  return api.post('/employees', employeeData);
};

export const updateEmployee = (id, employeeData) => {
  return api.put(`/employees/${id}`, employeeData);
};

export const deleteEmployee = (id) => {
  return api.delete(`/employees/${id}`);
};

// Attendance API
export const createAttendance = (attendanceData) => {
  return api.post('/attendance', attendanceData);
};

export const getAttendance = (employeeId, month, year) => {
  return api.get(`/attendance/${employeeId}/${month}/${year}`);
};

export const getAllAttendance = (month, year) => {
  const params = {};
  if (month) params.month = month;
  if (year) params.year = year;
  return api.get('/attendance', { params });
};

// Payroll API
export const calculatePayroll = (payrollData) => {
  return api.post('/payroll', payrollData);
};

export const getPayrollById = (id) => {
  return api.get(`/payroll/${id}`);
};

export const getAllPayrolls = (month, year) => {
  const params = {};
  if (month) params.month = month;
  if (year) params.year = year;
  return api.get('/payroll', { params });
};

// Payslip API
export const getPayslip = (id) => {
  return api.get(`/payslip/${id}`);
};

export default api;

