import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: '', message: '' });

    if (form.password !== form.confirm) {
      setStatus({ type: 'error', message: 'Passwords do not match.' });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, password: form.password }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Signup failed.');
      }

      const userData = result.user;
      localStorage.setItem('resolveXUser', JSON.stringify(userData));
      window.dispatchEvent(new Event('userChanged'));
      setStatus({ type: 'success', message: `Account created – welcome, ${userData.name.split(' ')[0]}!` });
      setForm({ name: '', email: '', password: '', confirm: '' });
      navigate('/overview');
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="login-page min-h-screen flex">
      <div className="login-left-section">
        <div className="login-card">
          <div className="login-text">
            <div className="heading">Create your ResolveX account</div>
            <div className="sub-heading">Register to submit reports and track campus issues.</div>
          </div>
          <form className="login-form" onSubmit={handleSubmit}>
            <div className="login-info">
              <div className="email-text">Full name</div>
              <input
                className="email-textbox"
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                required
              />
              <div className="email-text">Email</div>
              <input
                className="email-textbox"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@ruet.ac.bd"
                required
              />
              <div className="password-text">Password</div>
              <input
                className="password-textbox"
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Create a strong password"
                required
              />
              <div className="password-text">Confirm password</div>
              <input
                className="password-textbox"
                type="password"
                name="confirm"
                value={form.confirm}
                onChange={handleChange}
                placeholder="Repeat your password"
                required
              />
            </div>
            <button className="login-button" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Creating account…' : 'Create account'}
            </button>
          </form>

          {status.message && (
            <div className={`form-status ${status.type}`}>{status.message}</div>
          )}

          <p className="login-link">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>

      <div className="login-right-section">
        <img src="/assets/images/LoginPicture.jpeg" alt="signup visual" />
      </div>
    </div>
  );
}

export default Signup;
