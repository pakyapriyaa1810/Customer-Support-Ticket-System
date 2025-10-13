import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

export default function Header({ isLoggedIn, onLogout }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="header-nav">
      <Link to={isLoggedIn ? "/home" : "/"} className="brand-title">
        SupportCenter
      </Link>

      <div className="nav-links">
        {isLoggedIn ? (
          <>
            <Link to="/home" className={`nav-link ${isActive('/home') ? 'active' : ''}`}>Home</Link>
            <Link to="/tickets" className={`nav-link ${isActive('/tickets') ? 'active' : ''}`}>Tickets</Link>
            <Link 
              to="/tickets/new" 
              className="btn-primary" 
              style={{ padding: '8px 15px', fontSize: '1rem' }}
            >
              New Ticket
            </Link>
            <Link to="/knowledge-base" className={`nav-link ${isActive('/knowledge-base') ? 'active' : ''}`}>KB</Link>
            <Link to="/analytics" className={`nav-link ${isActive('/analytics') ? 'active' : ''}`}>Analytics</Link>

            <button 
              onClick={handleLogout} 
              className="btn-secondary" 
              style={{ marginLeft: '10px' }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className={`nav-link ${isActive('/login') ? 'active' : ''}`}>Login</Link>
            <Link 
              to="/register" 
              className="btn-primary" 
              style={{ padding: '10px 15px', fontSize: '0.95rem' }}
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
