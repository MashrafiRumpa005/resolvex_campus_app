import { NavLink } from 'react-router-dom';

function Footer() {
  return (
    <footer className="site-footer">
      <div>© 2026 RUET. Built for Excellence.</div>
      <div className="footer-links">
        <NavLink to="/about">About</NavLink>
        <NavLink to="/complaint">Report</NavLink>
        <NavLink to="/noticeboard">Notice</NavLink>
      </div>
    </footer>
  );
}

export default Footer;
