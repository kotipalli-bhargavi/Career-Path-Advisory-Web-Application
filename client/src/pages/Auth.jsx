import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { authService } from '../services/api';
import './Auth.css';

export default function Auth({ onLoginSuccess, addToast }) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [isRegister, setIsRegister] = useState(searchParams.get('mode') === 'register');
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '', role: 'student' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Sync mode if query params change
  useEffect(() => {
    setIsRegister(searchParams.get('mode') === 'register');
  }, [searchParams]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const validateForm = () => {
    if (isRegister && !formData.name.trim()) return "Name is required";
    if (!formData.email.trim()) return "Email is required";
    if (!/\S+@\S+\.\S+/.test(formData.email)) return "Invalid email format";
    if (!formData.password) return "Password is required";
    if (formData.password.length < 6) return "Password must be at least 6 characters";
    if (isRegister && formData.password !== formData.confirmPassword) return "Passwords do not match";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError('');

    try {
      let result;
      if (isRegister) {
        result = await authService.register(
          formData.name.trim(),
          formData.email.trim(),
          formData.password,
          formData.role
        );
        addToast("Registration completed successfully!", "success");
      } else {
        result = await authService.login(
          formData.email.trim(),
          formData.password
        );
        addToast(`Welcome back, ${result.user.name}!`, "success");
      }

      onLoginSuccess(result.user, result.token);

      // Redirect based on role
      if (result.user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.message || "Authentication failed. Please try again.");
      addToast(err.message || "Authentication failed", "danger");
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = async (email, password) => {
    setLoading(true);
    setError('');
    try {
      const result = await authService.login(email, password);
      addToast(`Logged in as ${result.user.name} (${result.user.role})`, "success");
      onLoginSuccess(result.user, result.token);
      if (result.user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page fade-in">
      <div className="auth-container glass-card">
        {/* Toggle tabs */}
        <div className="auth-tabs">
          <button 
            className={`auth-tab-btn ${!isRegister ? 'active' : ''}`}
            onClick={() => { setIsRegister(false); setError(''); }}
            disabled={loading}
          >
            Sign In
          </button>
          <button 
            className={`auth-tab-btn ${isRegister ? 'active' : ''}`}
            onClick={() => { setIsRegister(true); setError(''); }}
            disabled={loading}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <h2 className="auth-title">{isRegister ? 'Create Account' : 'Welcome Back'}</h2>
          <p className="auth-subtitle">
            {isRegister ? 'Register to get matching stream recommendations' : 'Access your customized career timeline'}
          </p>

          {error && <div className="auth-error-alert">{error}</div>}

          {isRegister && (
            <div className="form-group">
              <label className="form-label" htmlFor="name">FullName *</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                value={formData.name} 
                onChange={handleInputChange} 
                className="form-input" 
                required 
              />
            </div>
          )}

          <div className="form-group">
            <label className="form-label" htmlFor="email">Email Address *</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              value={formData.email} 
              onChange={handleInputChange} 
              className="form-input" 
              required 
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">Password *</label>
            <input 
              type="password" 
              id="password" 
              name="password" 
              value={formData.password} 
              onChange={handleInputChange} 
              className="form-input" 
              required 
            />
          </div>

          {isRegister && (
            <>
              <div className="form-group">
                <label className="form-label" htmlFor="confirmPassword">Confirm Password *</label>
                <input 
                  type="password" 
                  id="confirmPassword" 
                  name="confirmPassword" 
                  value={formData.confirmPassword} 
                  onChange={handleInputChange} 
                  className="form-input" 
                  required 
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="role">Account Type</label>
                <select 
                  id="role" 
                  name="role" 
                  value={formData.role} 
                  onChange={handleInputChange} 
                  className="form-input form-select"
                >
                  <option value="student">Student Profile</option>
                  <option value="admin">Administrator Panel</option>
                </select>
              </div>
            </>
          )}

          <button type="submit" className="btn btn-primary w-full mt-4" disabled={loading}>
            {loading ? <div className="loader"></div> : (isRegister ? 'Sign Up' : 'Sign In')}
          </button>
        </form>

        {/* Quick Demo Credentials Panel */}
        <div className="demo-credentials-panel">
          <p className="demo-title">Quick Demo Login (Portfolio Mode)</p>
          <div className="demo-buttons">
            <button 
              className="btn btn-secondary btn-sm"
              onClick={() => handleQuickLogin("rahul@gmail.com", "password123")}
              disabled={loading}
            >
              🔑 Student Demo
            </button>
            <button 
              className="btn btn-secondary btn-sm"
              onClick={() => handleQuickLogin("admin@compass.com", "adminpassword")}
              disabled={loading}
            >
              ⚙️ Admin Demo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
