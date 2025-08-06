import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('cmis_logged_in'));
  const handleLogout = () => {
    localStorage.removeItem('cmis_logged_in');
    navigate('/');
  };
  return (
    <div className="card" style={{ maxWidth: 500 }}>
      <h2>Welcome{user && user.fullName ? `, ${user.fullName}` : ''}!</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', margin: '2rem 0' }}>
        <Link className="link-btn" to="/marks">Student Marks</Link>
        <Link className="link-btn" to="/courses">Course Details</Link>
        <Link className="link-btn" to="/fees">Fee Details</Link>
      </div>
      <button className="logout-btn" onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default Dashboard;
