import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Profile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = window.localStorage.getItem('resolveXUser');
    if (stored) {
      setUser(JSON.parse(stored));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('resolveXUser');
    window.dispatchEvent(new Event('userChanged'));
    navigate('/');
  };

  if (!user) {
    return (
      <section className="page-panel overview-page">
        <div className="section-header">
          <h1>Profile settings</h1>
          <p>Sign in to view and manage your profile details.</p>
        </div>
        <div className="profile-empty">
          <p>You are not signed in.</p>
          <Link className="button button-secondary" to="/login">
            Sign in now
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page-panel overview-page">
      <div className="section-header">
        <h1>Profile settings</h1>
        <p>Manage your account details and sign out securely.</p>
      </div>
      <div className="profile-panel">
        <div className="profile-card">
          <div className="profile-card-header">
            <div className="profile-avatar-large">👤</div>
            <div>
              <h2>{user.name}</h2>
              <p className="muted">{user.email}</p>
            </div>
          </div>
          <div className="profile-detail-row">
            <span>Account type</span>
            <strong>Standard user</strong>
          </div>
          <div className="profile-detail-row">
            <span>Campus affiliation</span>
            <strong>RUET</strong>
          </div>
          <button type="button" className="logout-button profile-action" onClick={handleLogout}>
            Log out
          </button>
        </div>
      </div>
    </section>
  );
}

export default Profile;
