// src/components/LogoutButton.jsx
import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const LogoutButton = () => {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login'); // redirect to login page after logout
  };

  return (
    <button onClick={handleLogout} style={{ padding: 10, marginLeft: 10 }}>
      Logout
    </button>
  );
};

export default LogoutButton;
