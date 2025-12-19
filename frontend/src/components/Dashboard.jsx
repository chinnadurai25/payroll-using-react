import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { getUser, logout } from '../utils/auth';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const user = getUser();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <nav className="dashboard-nav">
        <div className="nav-header">
          <h1>Payroll Management</h1>
          <div className="user-info">
            <span>Welcome, {user?.username}</span>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </div>
        </div>
        <div className="nav-links">
          <Link to="/dashboard/employees">Employee Management</Link>
          <Link to="/dashboard/attendance">Attendance</Link>
          <Link to="/dashboard/payroll">Payroll Calculation</Link>
        </div>
      </nav>
      <main className="dashboard-content">
        <Outlet />
      </main>
    </div>
  );
};

export default Dashboard;

