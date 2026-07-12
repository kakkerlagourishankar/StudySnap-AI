/*
  Navbar.js
  ---------
  Top navigation bar with logo, links, theme toggle, and logout.
*/

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = React.useState(false);

  // Function to add 'active' class to current route link
  const isActive = (path) => location.pathname === path ? 'active' : '';

  // Close mobile menu when navigating
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <span className="logo-icon">📚</span>
          <span className="logo-text">StudySnap</span>
        </Link>

        <button
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          {isAuthenticated ? (
            <>
              <Link className={`nav-link ${isActive('/dashboard')}`} to="/dashboard" onClick={closeMenu}>
                Dashboard
              </Link>
              <Link className={`nav-link ${isActive('/history')}`} to="/history" onClick={closeMenu}>
                History
              </Link>
              <Link className={`nav-link ${isActive('/profile')}`} to="/profile" onClick={closeMenu}>
                Profile
              </Link>
            </>
          ) : (
            <>
              <Link className={`nav-link ${isActive('/about')}`} to="/about" onClick={closeMenu}>
                About
              </Link>
              <Link className={`nav-link ${isActive('/contact')}`} to="/contact" onClick={closeMenu}>
                Contact
              </Link>
            </>
          )}
        </div>

        <div className="navbar-actions">
          <ThemeToggle />

          {isAuthenticated ? (
            <div className="navbar-user">
              <span className="user-name">Hi, {user?.name?.split(' ')[0] || 'User'}</span>
              <button className="btn btn-logout" onClick={logout}>
                Logout
              </button>
            </div>
          ) : (
            <div className="navbar-auth">
              <Link className="btn btn-login" to="/login">
                Login
              </Link>
              <Link className="btn btn-primary" to="/register">
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
