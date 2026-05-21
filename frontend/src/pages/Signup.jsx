import { useState } from 'react';
import { Link } from 'react-router-dom';

function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  return (
    <div className="signup-page min-h-screen flex">
      <div className="wrapper">
        <div className="form-container">
          <div className="form-header">
            <div className="logo-mark">◈</div>
            <h1>SIGN UP</h1>
          </div>
          <form className="form" noValidate>
            <div className="field-group">
              <label htmlFor="name-input">Full Name</label>
              <div className="input-wrapper">
                <span className="input-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                  </svg>
                </span>
                <input
                  id="name-input"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. Mr. Bean"
                  autoComplete="name"
                />
                <span className="status-icon" />
              </div>
              <div className="error-msg" />
            </div>
            <div className="field-group">
              <label htmlFor="email-input">Email Address</label>
              <div className="input-wrapper">
                <span className="input-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-10 7L2 7" />
                  </svg>
                </span>
                <input
                  id="email-input"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="name@ruet.ac.bd"
                  autoComplete="email"
                />
                <span className="status-icon" />
              </div>
              <div className="error-msg" />
            </div>
            <div className="field-group">
              <label htmlFor="password-input">Password</label>
              <div className="input-wrapper">
                <span className="input-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>
                <input
                  id="password-input"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Min. 8 characters"
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  className="toggle-password"
                  aria-label="Toggle password"
                  onClick={() => setShowPassword((value) => !value)}
                >
                  <svg className="eye-open" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ display: showPassword ? 'none' : 'block' }}>
                    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  <svg className="eye-closed" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ display: showPassword ? 'block' : 'none' }}>
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                </button>
              </div>
              <div className="strength-bar-wrap">
                <div className={`strength-bar ${form.password.length >= 8 ? 'strong' : form.password.length > 4 ? 'medium' : 'weak'}`} />
              </div>
              <div className="error-msg" />
            </div>
            <div className="field-group">
              <label htmlFor="repeat-password-input">Confirm Password</label>
              <div className="input-wrapper">
                <span className="input-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </span>
                <input
                  id="repeat-password-input"
                  type={showConfirm ? 'text' : 'password'}
                  name="confirm"
                  value={form.confirm}
                  onChange={handleChange}
                  placeholder="Repeat password"
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  className="toggle-password"
                  aria-label="Toggle password"
                  onClick={() => setShowConfirm((value) => !value)}
                >
                  <svg className="eye-open" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ display: showConfirm ? 'none' : 'block' }}>
                    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  <svg className="eye-closed" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ display: showConfirm ? 'block' : 'none' }}>
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11 8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                </button>
              </div>
              <div className="error-msg" />
            </div>
            <button type="button" className="submit-btn">
              <span className="btn-text">Create Account</span>
              <span className="btn-arrow">→</span>
            </button>
          </form>

          <p className="login-link">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>

      <div className="right-section">
        <img src="/assets/images/LoginPicture.jpeg" alt="Sign up visual" />
      </div>
    </div>
  );
}

export default Signup;
