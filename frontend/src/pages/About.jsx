import { Link } from 'react-router-dom';

function About() {
  return (
    <div className="about-page">
      <nav>
        <Link className="nav-brand" to="/">
          <span className="dot" />SmartCampus IRS
        </Link>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/about" className="active">About</Link>
          <Link to="/issues">Feed</Link>
          <Link to="/complaint">Report Issue</Link>
        </div>
        <Link to="/login" className="nav-cta">Sign In</Link>
      </nav>

      <section className="hero">
        <div className="tag-pill"><span />Smart Campus Initiative</div>
        <h1>
          A smarter way to resolve<br />
          <em>campus issues</em>
        </h1>
        <p>
          An intelligent reporting platform that connects students, teachers, and administrators — turning problems into resolutions,
          transparently.
        </p>
        <div className="hero-actions">
          <Link to="/complaint" className="btn-primary">Report an Issue</Link>
          <Link to="/issues" className="btn-outline">View Public Feed</Link>
        </div>
      </section>

      <div className="stats-bar">
        <div className="stats-inner">
          <div className="stat-item">
            <span className="num">3</span>
            <span className="lbl">User Roles</span>
          </div>
          <div className="stat-item">
            <span className="num">2</span>
            <span className="lbl">Feed Types</span>
          </div>
          <div className="stat-item">
            <span className="num">5</span>
            <span className="lbl">Status Stages</span>
          </div>
          <div className="stat-item">
            <span className="num">∞</span>
            <span className="lbl">Issues Tracked</span>
          </div>
        </div>
      </div>

      <div className="container">
        <section className="section">
          <p className="section-label">Our Mission</p>
          <div className="mission-card">
            <div>
              <span className="quote-mark">"</span>
              <blockquote>
                Every campus problem deserves to be heard, tracked, and resolved — not ignored and forgotten.
              </blockquote>
            </div>
            <div className="mission-visual">
              <div className="flow-step">
                <div className="step-num">1</div>
                <div className="step-text">Student submits an issue with details &amp; photo</div>
              </div>
              <div className="flow-connector" />
              <div className="flow-step">
                <div className="step-num">2</div>
                <div className="step-text">Issue is logged with a unique tracking ID</div>
              </div>
              <div className="flow-connector" />
              <div className="flow-step">
                <div className="step-num">3</div>
                <div className="step-text">Admin or teacher reviews and takes action</div>
              </div>
              <div className="flow-connector" />
              <div className="flow-step">
                <div className="step-num">4</div>
                <div className="step-text">Resolution is posted and issue is closed</div>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <p className="section-label">Key Features</p>
          <h2 className="section-title">Everything needed to manage campus issues</h2>
          <p className="section-body" style={{ marginBottom: '32px' }}>
            Designed for real campus workflows — from submission to resolution, every step is clear, tracked, and accountable.
          </p>
          <div className="features-grid">
            <div className="feat-card">
              <div className="feat-icon" style={{ background: 'rgba(42,100,150,0.12)' }}>
                <svg width="22" height="22" fill="none" stroke="#2a6496" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
              </div>
              <h3>Issue Submission</h3>
              <p>
                Students upload issues with descriptions, photos, and location. Each report gets a unique ID for tracking throughout its lifecycle.
              </p>
            </div>
            <div className="feat-card">
              <div className="feat-icon" style={{ background: 'rgba(29,158,117,0.12)' }}>
                <svg width="22" height="22" fill="none" stroke="#1d9e75" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <polyline points="9 11 12 14 22 4" />
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                </svg>
              </div>
              <h3>Real-time Resolution Tracking</h3>
              <p>
                Admins and teachers update issue status live — Under Review, In Progress, or Resolved — so reporters always know what's happening.
              </p>
            </div>
            <div className="feat-card">
              <div className="feat-icon" style={{ background: 'rgba(127,119,221,0.12)' }}>
                <svg width="22" height="22" fill="none" stroke="#7f77dd" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <h3>Role-Based Access Control</h3>
              <p>
                Students, teachers, and administrators each have tailored dashboards and permissions — ensuring the right eyes see the right information.
              </p>
            </div>
            <div className="feat-card">
              <div className="feat-icon" style={{ background: 'rgba(186,117,23,0.12)' }}>
                <svg width="22" height="22" fill="none" stroke="#ba7517" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
                  <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
                  <line x1="6" y1="1" x2="6" y2="4" />
                  <line x1="10" y1="1" x2="10" y2="4" />
                  <line x1="14" y1="1" x2="14" y2="4" />
                </svg>
              </div>
              <h3>Issue History &amp; Archive</h3>
              <p>
                All closed issues are archived and searchable. Identify recurring patterns and make data-driven decisions to improve campus life.
              </p>
            </div>
          </div>
        </section>

        <section className="section">
          <p className="section-label">Feed System</p>
          <h2 className="section-title">Public visibility. Private security.</h2>
          <p className="section-body" style={{ marginBottom: '32px' }}>
            Not every issue should be public. Our dual-feed system gives flexibility without sacrificing transparency.
          </p>
          <div className="feed-cards">
            <div className="feed-card">
              <div className="feed-icon" style={{ background: 'rgba(42,100,150,0.12)' }}>
                <svg width="24" height="24" fill="none" stroke="#2a6496" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
              </div>
              <h3>Public Feed</h3>
              <p>
                Community-wide visibility. All campus members can view, follow progress, and stay informed about issues that affect everyone.
              </p>
              <ul>
                <li>Visible to all logged-in users</li>
                <li>Shows status updates in real time</li>
                <li>Builds campus accountability</li>
                <li>Encourages community reporting</li>
              </ul>
            </div>
            <div className="feed-card">
              <div className="feed-icon" style={{ background: 'rgba(99,26,90,0.10)' }}>
                <svg width="24" height="24" fill="none" stroke="#7f77dd" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </div>
              <h3>Private Feed</h3>
              <p>
                Sensitive issues are restricted to authorized staff only — protecting student privacy while ensuring the right people take action.
              </p>
              <ul>
                <li>Accessible only to admins &amp; teachers</li>
                <li>Protects sensitive personal reports</li>
                <li>Secure resolution workflow</li>
                <li>Confidential issue handling</li>
              </ul>
            </div>
          </div>
        </section>
      </div>

      <section className="section cta-card">
        <h2>Ready to make your campus safer?</h2>
        <p>
          Start reporting issues with the full context administrators need to move from problem to resolution faster.
        </p>
        <div className="cta-actions">
          <Link to="/signup" className="cta-btn-w">Create account</Link>
          <Link to="/login" className="cta-btn-g">Sign in</Link>
        </div>
      </section>

      <footer>
        © 2026 <strong>Smart Campus IRS</strong>. All rights reserved.
      </footer>
    </div>
  );
}

export default About;
