import React, { useState, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const { setAuthData } = useContext(AuthContext); // Use setAuthData from context

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', form);

      // Use setAuthData to save token and user in state and localStorage
      setAuthData({ token: res.data.token, user: res.data.user });

      setMessage('✅ Logged in successfully! Redirecting...');

      // Redirect after a short delay
      setTimeout(() => {
        navigate('/profile');
      }, 1000);
    }catch (err) {
  console.error("Login error:", err.response || err.message || err);
  setMessage(err.response?.data?.msg || '❌ Error logging in');
}
  };

  return (
    <div style={{ maxWidth: 400, margin: 'auto', padding: 20 }}>
      <h2>Login</h2>
      {message && <p>{message}</p>}
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
          style={{ display: 'block', marginBottom: 10, width: '100%', padding: 8 }}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
          style={{ display: 'block', marginBottom: 10, width: '100%', padding: 8 }}
        />
        <button type="submit" style={{ padding: 10, width: '100%' }}>Login</button>
      </form>
    </div>
  );
};

export default Login;

