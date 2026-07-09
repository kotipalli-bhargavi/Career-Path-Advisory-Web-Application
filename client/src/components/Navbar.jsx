import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { CompassIcon, SunIcon, MoonIcon, UserIcon, LogOutIcon, MenuIcon, XIcon } from './Icons';
import { isMockMode, setMockMode } from '../services/api';
import './Navbar.css';

export default function Navbar({ user, onLogout, addToast }) {
  const [dark, setDark] = useState(document.documentElement.classList.contains('dark'));
  const [sandbox, setSandbox] = useState(isMockMode());
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleMockChange = () => {
      setSandbox(isMockMode());
    };
    window.addEventListener('mock_mode_changed', handleMockChange);
    return () => window.removeEventListener('mock_mode_changed', handleMockChange);
  }, []);

  const toggleTheme = () => {
    if (document.documentElement.classList.contains('dark')) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setDark(false);
      addToast("Switched to Light Theme", "success");
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setDark(true);
      addToast("Switched to Dark Theme", "success");
    }
  };

  const toggleSandbox = () => {
    const targetVal = !sandbox;
    setMockMode(targetVal);
    setSandbox(targetVal);
    addToast(
      targetVal ? "Switched to Local Sandbox Mode" : "Switched to Live Server Mode (API connection required)",
      "info"
    );
  };

  const handleLogoutClick = () => {
    onLogout();
    setDropdownOpen(false);
    addToast("Logged out successfully", "success");
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar glass-panel">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <CompassIcon className="logo-icon animate-spin-slow" />
          <span>CareerCompass</span>
        </Link>

        {/* Desktop Menu */}
        <div className="navbar-menu">
          <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>Home</Link>
          <Link to="/explorer" className={`nav-link ${isActive('/explorer') ? 'active' : ''}`}>Streams</Link>
          <Link to="/colleges" className={`nav-link ${isActive('/colleges') ? 'active' : ''}`}>Colleges</Link>
          <Link to="/resources" className={`nav-link ${isActive('/resources') ? 'active' : ''}`}>Scholarships & Exams</Link>
          {user && (
            <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} className={`nav-link ${isActive('/dashboard') || isActive('/admin') ? 'active' : ''}`}>
              Dashboard
            </Link>
          )}
        </div>

        {/* Action Controls */}
        <div className="navbar-actions">
          {/* Sandbox Toggle */}
          <button 
            className={`sandbox-badge ${sandbox ? 'sandbox-active' : 'sandbox-live'}`} 
            onClick={toggleSandbox}
            title={sandbox ? "Currently running on simulated local DB. Click to switch to Live." : "Currently running on live API server. Click to switch to Sandbox."}
          >
            <span className="dot animate-pulse"></span>
            {sandbox ? "Sandbox Mode" : "Live Server"}
          </button>

          {/* Theme Toggle */}
          <button className="theme-toggle-btn" onClick={toggleTheme} aria-label="Toggle Theme">
            {dark ? <SunIcon className="w-5 h-5" /> : <MoonIcon className="w-5 h-5" />}
          </button>

          {/* User Section */}
          {user ? (
            <div className="user-profile-menu">
              <button className="profile-btn" onClick={() => setDropdownOpen(!dropdownOpen)}>
                <div className="avatar-circle">
                  {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                </div>
                <span className="user-name">{user.name.split(' ')[0]}</span>
              </button>

              {dropdownOpen && (
                <div className="profile-dropdown glass-card scale-in">
                  <div className="dropdown-header">
                    <p className="dropdown-user-name">{user.name}</p>
                    <p className="dropdown-user-email">{user.email}</p>
                    <span className={`badge ${user.role === 'admin' ? 'badge-danger' : 'badge-primary'}`}>
                      {user.role}
                    </span>
                  </div>
                  <hr className="dropdown-divider" />
                  <Link to="/profile" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                    <UserIcon className="w-4 h-4" />
                    <span>My Profile</span>
                  </Link>
                  <button className="dropdown-item text-danger" onClick={handleLogoutClick}>
                    <LogOutIcon className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/auth" className="btn btn-secondary btn-sm">Sign In</Link>
              <Link to="/auth?mode=register" className="btn btn-primary btn-sm">Get Started</Link>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-drawer glass-panel fade-in">
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className={`mobile-nav-link ${isActive('/') ? 'active' : ''}`}>Home</Link>
          <Link to="/explorer" onClick={() => setMobileMenuOpen(false)} className={`mobile-nav-link ${isActive('/explorer') ? 'active' : ''}`}>Streams</Link>
          <Link to="/colleges" onClick={() => setMobileMenuOpen(false)} className={`mobile-nav-link ${isActive('/colleges') ? 'active' : ''}`}>Colleges</Link>
          <Link to="/resources" onClick={() => setMobileMenuOpen(false)} className={`mobile-nav-link ${isActive('/resources') ? 'active' : ''}`}>Scholarships & Exams</Link>
          {user && (
            <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} onClick={() => setMobileMenuOpen(false)} className={`mobile-nav-link ${isActive('/dashboard') || isActive('/admin') ? 'active' : ''}`}>
              Dashboard
            </Link>
          )}
          <hr className="mobile-divider" />
          {user ? (
            <>
              <Link to="/profile" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-link">
                My Profile ({user.name})
              </Link>
              <button onClick={handleLogoutClick} className="mobile-nav-link text-danger text-left">
                Logout
              </button>
            </>
          ) : (
            <div className="mobile-auth-btns">
              <Link to="/auth" onClick={() => setMobileMenuOpen(false)} className="btn btn-secondary w-full">Sign In</Link>
              <Link to="/auth?mode=register" onClick={() => setMobileMenuOpen(false)} className="btn btn-primary w-full">Get Started</Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
