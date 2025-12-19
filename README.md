# Payroll Management System

A complete Payroll Management System built with React.js frontend, Node.js/Express backend, MongoDB database, and JWT authentication. The system supports employee management, attendance tracking, payroll calculation, and payslip generation.

## Features

- **Authentication**: JWT-based authentication for Admin/HR users
- **Employee Management**: Full CRUD operations for employees
  - Name, Employee ID, Role
  - Basic Salary, HRA, Allowance
  - Configurable Tax Rate per employee
- **Attendance Tracking**: Daily attendance tracking with calendar view
  - Mark Present, Absent, or Leave for each day
  - Monthly summary (Working Days, Present Days, Leave Days)
- **Payroll Calculation**: Automatic payroll calculation
  - Total Earnings (Basic + HRA + Allowance)
  - PF (12% of Basic Salary)
  - Tax (Configurable rate per employee)
  - Net Salary calculation
- **Payslip Generation**: Generate and download payslips as PDF

## Technology Stack

### Frontend
- React.js 18.2.0
- React Router DOM 6.16.0
- Axios 1.5.0
- jsPDF 2.5.1

### Backend
- Node.js
- Express.js 4.18.2
- MongoDB (Mongoose 7.5.0)
- JWT (jsonwebtoken 9.0.2)
- bcrypt 5.1.1
- CORS 2.8.5

## Project Structure

```
payroll/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── EmployeeManagement.jsx
│   │   │   ├── Attendance.jsx
│   │   │   ├── PayrollCalculation.jsx
│   │   │   └── Payslip.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── utils/
│   │   │   └── auth.js
│   │   ├── App.jsx
│   │   └── index.js
│   ├── package.json
│   └── .env
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Employee.js
│   │   ├── Attendance.js
│   │   └── Payroll.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── employees.js
│   │   ├── attendance.js
│   │   ├── payroll.js
│   │   └── payslip.js
│   ├── middleware/
│   │   └── auth.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── employeeController.js
│   │   ├── attendanceController.js
│   │   ├── payrollController.js
│   │   └── payslipController.js
│   ├── server.js
│   ├── package.json
│   └── .env
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/payroll
JWT_SECRET=your_super_secret_jwt_key_change_in_production
```

4. Start the backend server:
```bash
npm start
```

The backend will run on `http://192.168.1.7:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory:
```env
REACT_APP_API_URL=http://192.168.1.7:5000
```

4. Start the frontend development server:
```bash
npm start
```

The frontend will run on `http://192.168.1.7:3000`

### Creating Default Admin User

To create a default admin user, you can use MongoDB shell or a tool like MongoDB Compass:

```javascript
use payroll
db.users.insertOne({
  username: "admin",
  password: "$2b$10$YourHashedPasswordHere", // Use bcrypt to hash your password
  role: "admin"
})
```

Or use a script to create the user (you'll need to hash the password using bcrypt).

## API Endpoints

### Authentication
- `POST /api/login` - Login (username, password)

### Employees
- `POST /api/employees` - Create employee (protected)
- `GET /api/employees` - Get all employees (protected)
- `GET /api/employees/:id` - Get employee by ID (protected)
- `PUT /api/employees/:id` - Update employee (protected)
- `DELETE /api/employees/:id` - Delete employee (protected)

### Attendance
- `POST /api/attendance` - Create/update attendance record (protected)
- `GET /api/attendance` - Get all attendance records (optional: ?month=X&year=Y) (protected)
- `GET /api/attendance/:employeeId/:month/:year` - Get attendance for specific employee/month/year (protected)

### Payroll
- `POST /api/payroll` - Calculate payroll (body: employeeId, month, year) (protected)
- `GET /api/payroll` - Get all payrolls (optional: ?month=X&year=Y) (protected)
- `GET /api/payroll/:id` - Get payroll by ID (protected)

### Payslip
- `GET /api/payslip/:id` - Get payslip data (protected)

## Payroll Calculation Logic

- **Total Earnings** = Basic Salary + HRA + Allowance
- **PF** = 12% of Basic Salary
- **Tax** = (Total Earnings - PF) × Tax Rate (configurable per employee)
- **Net Salary** = Total Earnings - PF - Tax

## Usage

1. **Login**: Access the application at `http://192.168.1.7:3000` and login with admin credentials.

2. **Employee Management**: 
   - Add new employees with their details
   - Edit employee information
   - Delete employees

3. **Attendance**:
   - Select an employee and month/year
   - Mark daily attendance (Present/Absent/Leave) using the calendar
   - View monthly summary

4. **Payroll Calculation**:
   - Select employee, month, and year
   - Click "Calculate Payroll" to generate payroll
   - View detailed breakdown of earnings and deductions
   - Click "View Payslip" to see the payslip

5. **Payslip**:
   - View detailed payslip information
   - Download payslip as PDF

## Network Configuration

The application is configured to run on LAN IP (`192.168.1.7`) instead of localhost, allowing access from other devices on the same Wi-Fi network:

- Frontend: `http://192.168.1.7:3000`
- Backend: `http://192.168.1.7:5000`

Make sure:
- Both devices are on the same Wi-Fi network
- Firewall allows connections on ports 3000 and 5000
- MongoDB is accessible (if using remote MongoDB)

## Security Notes

- Change the `JWT_SECRET` in production
- Use strong passwords for admin users
- Consider implementing rate limiting for production
- Use HTTPS in production
- Validate and sanitize all inputs

## License

ISC

## Support

For issues or questions, please check the code comments or create an issue in the repository.

