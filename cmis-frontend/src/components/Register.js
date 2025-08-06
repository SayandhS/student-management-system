import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [course, setCourse] = useState('');
  const [courses, setCourses] = useState([]);
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    import('../data/courses.json').then(data => setCourses(data.default || data));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!fullName || !email || !phone || !course || !password || !confirm) {
      setError('Please fill in all fields');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match');
      return;
    }
    const users = JSON.parse(localStorage.getItem('cmis_users') || '[]');
    if (users.find(u => u.email === email)) {
      setError('User already exists');
      return;
    }
    users.push({ fullName, email, phone, course, password });
    localStorage.setItem('cmis_users', JSON.stringify(users));
    setSuccess('Registration successful! Redirecting to login...');
    setTimeout(() => navigate('/'), 1200);
  };

  return (
    <div className="card">
      <h2>Register</h2>
      <form onSubmit={handleSubmit} autoComplete="off">
        <input
          type="text"
          placeholder="Full Name"
          value={fullName}
          onChange={e => setFullName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <input
          type="tel"
          placeholder="Phone Number"
          value={phone}
          onChange={e => setPhone(e.target.value)}
          required
        />
        <select value={course} onChange={e => setCourse(e.target.value)} required>
          <option value="">Select Course</option>
          {courses.map((c, idx) => (
            <option key={idx} value={c.name}>{c.name}</option>
          ))}
        </select>
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Confirm Password"
          value={confirm}
          onChange={e => setConfirm(e.target.value)}
          required
        />
        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}
        <button type="submit">Register</button>
      </form>
      <div style={{ marginTop: 16, textAlign: 'center' }}>
        <span>Already have an account? </span>
        <Link className="link-btn" to="/">Login</Link>
      </div>
    </div>
  );
};

export default Register;