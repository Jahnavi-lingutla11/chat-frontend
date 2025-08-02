import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';

import Register from './pages/Register';
import Login from './pages/Login';
import Profile from './pages/Profile';
import Chat from './pages/Chat'; // ✅ Import Chat

import PrivateRoute from './PrivateRoute';  // ✅ For protected routes
import LogoutButton from './components/LogoutButton';  // ✅ Logout button

import { AuthContext } from './context/AuthContext';

function App() {
  const { token } = useContext(AuthContext);

  return (
    <Router>
      <div style={{ maxWidth: 400, margin: 'auto', padding: 20 }}>
        <h1>MERN Chat App</h1>

        <nav style={{ marginBottom: 10 }}>
          {!token ? (
            <>
              <Link to="/register" style={{ marginRight: 10 }}>Register</Link>
              <Link to="/login" style={{ marginRight: 10 }}>Login</Link>
            </>
          ) : (
            <>
              <Link to="/profile" style={{ marginRight: 10 }}>Profile</Link>
              <Link to="/chat" style={{ marginRight: 10 }}>Chat</Link> {/* ✅ Chat link */}
              <LogoutButton />
            </>
          )}
        </nav>

        <hr />

        <Routes>
          <Route path="/" element={<Navigate to="/register" />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          
          {/* ✅ Protected routes */}
          <Route
            path="/profile"
            element={
              <PrivateRoute>
                <Profile />
              </PrivateRoute>
            }
          />
          <Route
            path="/chat"
            element={
              <PrivateRoute>
                <Chat />
              </PrivateRoute>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;






