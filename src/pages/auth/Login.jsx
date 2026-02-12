import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, Shield } from 'lucide-react';
import { users } from '../../data/dummyData';
import './Login.css';

const Login = ({ onLogin }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  // Quick login buttons for testing
  const quickLogins = [
    { email: 'rajesh@company.com', password: 'admin123', role: 'System Owner' },
    { email: 'priya@company.com', password: 'manager123', role: 'Manager' },
    { email: 'amit@company.com', password: 'consultant123', role: 'Consultant' },
    { email: 'suresh@tata.com', password: 'client123', role: 'Client' }
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Find user
    const user = users.find(
      u => u.email === formData.email && u.password === formData.password
    );

    if (user) {
      onLogin(user);
      navigate('/dashboard');
    } else {
      setError('Invalid email or password');
    }
  };

  const handleQuickLogin = (email, password) => {
    setFormData({ email, password });
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      onLogin(user);
      navigate('/dashboard');
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        {/* Left Side - Branding */}
        <div className="login-brand">
          <div className="brand-content">
            <div className="brand-logo">
              <Shield size={48} />
            </div>
            <h1>Project Governance Platform</h1>
            <p>Streamline your consulting projects with powerful governance tools</p>
            
            <div className="features-list">
              <div className="feature-item">
                <div className="feature-icon">✓</div>
                <span>Multi-level project hierarchy</span>
              </div>
              <div className="feature-item">
                <div className="feature-icon">✓</div>
                <span>Real-time progress tracking</span>
              </div>
              <div className="feature-item">
                <div className="feature-icon">✓</div>
                <span>Client portal access</span>
              </div>
              <div className="feature-item">
                <div className="feature-icon">✓</div>
                <span>Automated notifications</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="login-form-section">
          <div className="login-form-container">
            <div className="form-header">
              <h2>Welcome Back</h2>
              <p>Please login to your account</p>
            </div>

            <form onSubmit={handleSubmit} className="login-form">
              {error && (
                <div className="error-message">
                  {error}
                </div>
              )}

              <div className="form-group">
                <label>Email Address</label>
                <div className="input-wrapper">
                  <Mail size={20} className="input-icon" />
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Password</label>
                <div className="input-wrapper">
                  <Lock size={20} className="input-icon" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                  <button
                    type="button"
                    className="toggle-password"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <div className="form-options">
                <label className="remember-me">
                  <input type="checkbox" />
                  <span>Remember me</span>
                </label>
                <a href="#" className="forgot-password">Forgot Password?</a>
              </div>

              <button type="submit" className="login-button">
                Sign In
              </button>
            </form>

            {/* Quick Login Buttons for Testing */}
            <div className="quick-login-section">
              <div className="divider">
                <span>Quick Login (For Testing)</span>
              </div>
              
              <div className="quick-login-grid">
                {quickLogins.map((login, index) => (
                  <button
                    key={index}
                    type="button"
                    className="quick-login-btn"
                    onClick={() => handleQuickLogin(login.email, login.password)}
                  >
                    <Shield size={16} />
                    {login.role}
                  </button>
                ))}
              </div>
            </div>

            <div className="login-footer">
              <p>© 2024 Project Governance Platform. All rights reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;