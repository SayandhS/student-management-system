import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();
  return (
    <div className="card" style={{ maxWidth: 600, textAlign: 'center', padding: '3rem 2rem' }}>
      <h2 style={{ fontSize: '2.2rem', marginBottom: '1.5rem' }}>Welcome to Your University Portal</h2>
      <p style={{ fontSize: '1.15rem', color: '#444', marginBottom: '2.5rem' }}>
        Manage your courses, marks, and fees with ease. Access your student dashboard, register for new courses, and stay up to date with your academic progress—all in one place.
      </p>
      <button style={{ maxWidth: 220, fontSize: '1.1rem', margin: '0 auto' }} onClick={() => navigate('/login')}>
        Login to Portal
      </button>
    </div>
  );
};

export default Home;