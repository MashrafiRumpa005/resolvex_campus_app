import { NavLink } from 'react-router-dom';

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/complaint', label: 'Report' },
  { path: '/issues', label: 'Issue Feed' },
  { path: '/noticeboard', label: 'Noticeboard' },
  { path: '/about', label: 'About' },
];

function Header() {
  return (
    <header className="site-header">
      <div className="brand">
        <span className="brand-logo">ResolveX</span>
      </div>
      <nav className="site-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            {item.label}
          </NavLink>
        ))}
        <NavLink to="/login" className="nav-link login-link">
          Log in
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
