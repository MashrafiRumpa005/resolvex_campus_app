import { useState } from 'react';
import { Link } from 'react-router-dom';

function Login() {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const handleChange = (event) => {
    const { name, value } = event.target;
    setCredentials((current) => ({ ...current, [name]: value }));
  };

  return (
    <div className="login-page min-h-screen flex">
      <div className="login-left-section">
        <div className="login-text">
          <div className="heading">Login To Your Account</div>
          <div className="sub-heading">Enter your email and password to login</div>
        </div>
        <div className="login-info">
          <div className="email-text">Email</div>
          <input
            className="email-textbox"
            type="email"
            name="email"
            value={credentials.email}
            onChange={handleChange}
            placeholder="1234567@student.ruet.ac.bd"
          />
          <div className="password-text">Password</div>
          <input
            className="password-textbox"
            type="password"
            name="password"
            value={credentials.password}
            onChange={handleChange}
            placeholder="*******"
          />
          <div>
            <button className="login-button">Login</button>
          </div>
        </div>
        <div>
          <a className="forgot-password" href="#">Forgot password?</a>
        </div>
        <div className="donot-have-account">
          Don&apos;t have an account? <span><Link className="signup-link" to="/signup">Sign up</Link></span>
        </div>
      </div>

      <div className="login-right-section">
        <img src="/assets/images/LoginPicture.jpeg" alt="login_page_image" />
      </div>
    </div>
  );
}

export default Login;
