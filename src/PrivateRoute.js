import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from './context/AuthContext';

const PrivateRoute = ({ children }) => {
  const { token } = useContext(AuthContext);

  if (!token) {
    // Not logged in, redirect to login page
    return <Navigate to="/login" />;
  }

  // Logged in, render the children components (protected page)
  return children;
};

export default PrivateRoute;
