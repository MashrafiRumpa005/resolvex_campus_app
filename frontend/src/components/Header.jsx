import { useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const navItems = [
  { path: '/overview', label: 'Overview' },
  { path: '/complaint', label: 'Report' },
  { path: '/issues', label: 'Issue Feed' },
  { path: '/noticeboard', label: 'Noticeboard' },
  { path: '/about', label: 'About' },
];

function Header() {
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = window.localStorage.getItem('resolveXUser');
    if (stored) {
      setUser(JSON.parse(stored));
    }

    const handleUserChange = () => {
      const current = window.localStorage.getItem('resolveXUser');
      setUser(current ? JSON.parse(current) : null);
    };

    window.addEventListener('storage', handleUserChange);
    window.addEventListener('userChanged', handleUserChange);
    return () => {
      window.removeEventListener('storage', handleUserChange);
      window.removeEventListener('userChanged', handleUserChange);
    };
  }, []);

  const logout = () => {
    window.localStorage.removeItem('resolveXUser');
    setUser(null);
    setMenuOpen(false);
    window.dispatchEvent(new Event('userChanged'));
    navigate('/');
  };

  return (
    <header className="site-header">
      <div className="brand">
        <NavLink to="/" className="brand-logo nav-link">ResolveX</NavLink>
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

        {user ? (
          <div className="profile-menu">
            <button
              type="button"
              className="profile-button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
            >
              <span className="profile-avatar">👤</span>
              <span className="profile-name">{user.name.split(' ')[0]}</span>
            </button>
            {menuOpen && (
              <div className="profile-dropdown">
                <NavLink to="/profile" className="profile-item" onClick={() => setMenuOpen(false)}>
                  Profile settings
                </NavLink>
                <NavLink to="/overview" className="profile-item" onClick={() => setMenuOpen(false)}>
                  Dashboard
                </NavLink>
                <button type="button" className="profile-item logout-button" onClick={logout}>
                  Log out
                </button>
              </div>
            )}
          </div>
        ) : (
          <>
            <NavLink to="/signup" className={({ isActive }) => (isActive ? 'nav-link signup-cta active' : 'nav-link signup-cta')}>
              Sign up
            </NavLink>
            <NavLink to="/login" className="nav-link login-link">
              Log in
            </NavLink>
          </>
        )}
      </nav>
    </header>
  );
}

export default Header;
