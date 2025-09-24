import React, { useContext, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import AppContext from '../context/AppContext';
import ChatbotDrawer from './ChatbotDrawer';

export default function Header() {
  const navigate = useNavigate();
  const { theme, setTheme, userRole, currentUser, logout } = useContext(AppContext) || { theme: 'light', setTheme: () => {} };
  const [chatOpen, setChatOpen] = useState(false);

  function roleHome(role) {
    if (role === 'patient') return '/patient';
    if (role === 'doctor') return '/doctor';
    if (role === 'admin') return '/admin';
    return '/';
  }

  return (
    <header className="header">
      <div className="container">
        <nav className="nav">
          <div className="logo"><Link to={roleHome(userRole)} style={{ color: 'inherit', textDecoration: 'none' }}>AyurSutra</Link></div>
          <ul className="nav-links">
            {!userRole && (
              <li><NavLink to="/" end>Home</NavLink></li>
            )}
            {userRole === 'patient' && (
              <li><NavLink to="/patient">Patient</NavLink></li>
            )}
            {userRole === 'doctor' && (
              <li><NavLink to="/doctor">Doctor</NavLink></li>
            )}
            {userRole === 'admin' && (
              <li><NavLink to="/admin">Admin</NavLink></li>
            )}
          </ul>
          <div className="nav-controls">
            <button className="btn" aria-label="Open Chatbot" onClick={() => setChatOpen(true)} style={{ padding: '0.5rem 0.75rem' }}>
              ☰
            </button>
            <button
              aria-label="Toggle Theme"
              className="theme-toggle"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            >
              {theme === 'light' ? '🌞' : '🌙'}
            </button>
            {!userRole ? (
              <button className="btn btn-primary" onClick={() => navigate('/login')}>Login</button>
            ) : (
              <div className="auth-buttons">
                <span style={{ color: 'var(--surface-elevated)' }}>{currentUser?.name} ({userRole})</span>
                <button className="btn btn-secondary" onClick={logout}>Logout</button>
              </div>
            )}
          </div>
        </nav>
      </div>
      <ChatbotDrawer open={chatOpen} onClose={() => setChatOpen(false)} />
    </header>
  );
}
