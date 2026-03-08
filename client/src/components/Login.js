import React, { useState } from 'react';
import '../styles/Login.css';
import Swal from 'sweetalert2';

function Login({ onClose, onLoginSuccess, onSignUpClick }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(email)) {
      newErrors.email = 'Please enter a valid email';
    }

    // Password validation
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      
      // Store login info
      localStorage.setItem('user', JSON.stringify({ email }));
      
      // Show success alert
      Swal.fire({
        title: 'Login Successful!',
        text: 'Welcome back to your AI Resume Builder',
        icon: 'success',
        confirmButtonText: 'Continue',
        confirmButtonColor: '#4CAF50',
        timer: 2000,
        timerProgressBar: true
      }).then(() => {
        onLoginSuccess?.();
        onClose?.();
      });
    }, 1500);
  };

  return (
    <div className="login-container">
      <div className="login-modal">
        {/* Close Button */}
        <button className="close-btn" onClick={onClose}>×</button>

        {/* Header */}
        <div className="login-header">
          <h1>Welcome Back! 👋</h1>
          <p>Sign in to access your resume builder</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="login-form">
          {/* Email Field */}
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <div className="input-wrapper">
              <span className="input-icon">✉️</span>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`form-input ${errors.email ? 'input-error' : ''}`}
                required
                autoComplete="email"
              />
            </div>
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          {/* Password Field */}
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="input-wrapper">
              <span className="input-icon">🔒</span>
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password (min 6 characters)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`form-input ${errors.password ? 'input-error' : ''}`}
                required
                autoComplete="current-password"
                minLength="6"
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
            {errors.password && <span className="error-text">{errors.password}</span>}
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="form-options">
            <label className="remember-me">
              <input type="checkbox" name="remember" />
              <span>Remember me</span>
            </label>
            <button type="button" className="forgot-password" onClick={() => alert('Forgot password functionality not implemented yet')}>Forgot Password?</button>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="btn-submit"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span className="spinner"></span>
                Signing in...
              </>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="form-divider">
          <span>OR</span>
        </div>

        {/* Social Login */}
        <div className="social-login">
          <button type="button" className="social-btn google">
            <span>🔵</span> Google
          </button>
          <button type="button" className="social-btn github">
            <span>⚫</span> GitHub
          </button>
          <button type="button" className="social-btn linkedin">
            <span>🔷</span> LinkedIn
          </button>
        </div>

        {/* Sign Up Link */}
        <div className="signup-link">
          <p>Don't have an account? <button className="signup-btn" onClick={onSignUpClick}>Create one now</button></p>
        </div>
      </div>
    </div>
  );
}

export default Login;
