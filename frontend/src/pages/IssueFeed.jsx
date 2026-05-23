import '../styles/issue_feed.css';

function IssueFeed() {
  return (
    <div className="issue-feed-page">
      <div className="layout">
        <aside className="left-sidebar" id="leftSidebar">
          <div className="sidebar-header">
            <div className="sidebar-brand">
              <div className="brand-icon">
                <svg viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="2" y="2" width="6" height="6" rx="1.5" fill="white" opacity="0.9" />
                  <rect x="10" y="2" width="6" height="6" rx="1.5" fill="white" opacity="0.6" />
                  <rect x="2" y="10" width="6" height="6" rx="1.5" fill="white" opacity="0.6" />
                  <rect x="10" y="10" width="6" height="6" rx="1.5" fill="white" opacity="0.3" />
                </svg>
              </div>
              <div>
                <div className="brand-name">CampusDesk</div>
                <div className="brand-sub">Issue Management</div>
              </div>
            </div>
          </div>

          <div className="filter-section">
            <div className="filter-section-title">Status</div>
            <div className="filter-item active">
              <input type="radio" name="status" defaultChecked /> <label>All Issues</label>
            </div>
            <div className="filter-item">
              <input type="radio" name="status" /> <label>Pending</label>
              <div className="status-dot" style={{ background: '#F59E0B' }} />
            </div>
            <div className="filter-item">
              <input type="radio" name="status" /> <label>In Progress</label>
              <div className="status-dot" style={{ background: 'var(--blue-400)' }} />
            </div>
            <div className="filter-item">
              <input type="radio" name="status" /> <label>Resolved</label>
              <div className="status-dot" style={{ background: 'var(--green-400)' }} />
            </div>
          </div>

          <div className="filter-section">
            <div className="filter-section-title">Category</div>
            <div className="filter-item"><input type="checkbox" /> <label>⚡ Electrical</label></div>
            <div className="filter-item"><input type="checkbox" /> <label>💧 Water</label></div>
            <div className="filter-item"><input type="checkbox" /> <label>📡 Internet</label></div>
            <div className="filter-item"><input type="checkbox" /> <label>🏫 Classroom</label></div>
            <div className="filter-item"><input type="checkbox" /> <label>🏠 Hostel</label></div>
          </div>

          <div className="filter-section">
            <div className="filter-section-title">Sort By</div>
            <div className="filter-item active">
              <input type="radio" name="sort" defaultChecked /> <label>Newest First</label>
            </div>
            <div className="filter-item">
              <input type="radio" name="sort" /> <label>Oldest First</label>
            </div>
            <div className="filter-item">
              <input type="radio" name="sort" /> <label>Most Liked</label>
            </div>
          </div>
        </aside>

        <div className="middle">
          <div className="top-bar">
            <div className="search-wrap">
              <span className="search-icon">🔍</span>
              <input className="search-input" type="text" placeholder="Search issues by title, category, or building..." />
            </div>
            <button className="new-issue-btn" type="button">
              <span style={{ fontSize: 16, lineHeight: 1 }}>+</span> New Issue
            </button>
          </div>

          <div className="feed">
            <article className="post-card">
              <div className="post-header">
                <div className="post-user">
                  <div className="avatar">JD</div>
                  <div>
                    <div className="post-user-name">John Doe</div>
                    <div className="post-meta"><span>Electrical</span> · 2 hours ago · Lab 302</div>
                  </div>
                </div>
                <span className="status-badge status-pending">Pending</span>
              </div>
              <div className="post-body">
                The ceiling fan in Lab 302 is not working since yesterday morning. The room gets very hot during afternoon sessions. Please fix it as soon as possible.
              </div>
              <div className="post-media">
                <img className="post-img" src="/assets/images/LoginPicture.jpeg" alt="issue" />
              </div>
              <div className="post-actions">
                <div className="action-group">
                  <button type="button" className="action-btn">👍 Like 12</button>
                  <button type="button" className="action-btn">👎 Dislike 1</button>
                  <button type="button" className="action-btn">💬 Comment</button>
                </div>
                <span className="comment-count">3 comments</span>
              </div>
            </article>

            <div className="post-card">
              <div className="post-header">
                <div className="post-user">
                  <div className="avatar" style={{ background: 'var(--teal-50)', color: 'var(--teal-400)' }}>MM</div>
                  <div>
                    <div className="post-user-name">Mashrafi Maherin</div>
                    <div className="post-meta"><span>Water</span> · 5 hours ago · Hostel Block C</div>
                  </div>
                </div>
                <span className="status-badge status-progress">In Progress</span>
              </div>
              <div className="post-body">
                Water supply in Hostel Block C has been irregular for 3 days. Cold water is not available in the morning, causing significant inconvenience to students.
              </div>
              <div className="post-actions">
                <div className="action-group">
                  <button type="button" className="action-btn">👍 Like &nbsp;27</button>
                  <button type="button" className="action-btn">👎 Dislike &nbsp;0</button>
                  <button type="button" className="action-btn">💬 Comment</button>
                </div>
                <span className="comment-count">8 comments</span>
              </div>
            </div>

            <div className="post-card">
              <div className="post-header">
                <div className="post-user">
                  <div className="avatar" style={{ background: 'var(--amber-50)', color: 'var(--amber-400)' }}>AK</div>
                  <div>
                    <div className="post-user-name">Anika Khan</div>
                    <div className="post-meta"><span>Internet</span> · Yesterday · Library</div>
                  </div>
                </div>
                <span className="status-badge status-resolved">Resolved</span>
              </div>
              <div className="post-body">
                The Wi-Fi in the main library reading room is extremely slow, making it impossible to submit assignments or attend online classes. Speed drops below 1 Mbps.
              </div>
              <div className="post-actions">
                <div className="action-group">
                  <button type="button" className="action-btn">👍 Like &nbsp;45</button>
                  <button type="button" className="action-btn">👎 Dislike &nbsp;2</button>
                  <button type="button" className="action-btn">💬 Comment</button>
                </div>
                <span className="comment-count">14 comments</span>
              </div>
            </div>
          </div>
        </div>

        <div className="right-sidebar" id="rightSidebar">
          <div className="rs-section">
            <div className="rs-section-title">Overview</div>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-number" style={{ color: '#E24B4A' }}>18</div>
                <div className="stat-label">Pending</div>
              </div>
              <div className="stat-card">
                <div className="stat-number" style={{ color: 'var(--blue-600)' }}>7</div>
                <div className="stat-label">In Progress</div>
              </div>
              <div className="stat-card">
                <div className="stat-number" style={{ color: 'var(--green-400)' }}>134</div>
                <div className="stat-label">Resolved</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">159</div>
                <div className="stat-label">Total</div>
              </div>
            </div>
          </div>

          <div className="rs-section">
            <div className="rs-section-title">
              Notifications
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="notification-count">3</span>
                <span className="see-all">All</span>
              </span>
            </div>
            <div className="notif-item unread">
              <div className="notif-avatar" style={{ background: 'var(--blue-50)', color: 'var(--blue-800)' }}>
                RA
                <div className="notif-icon" style={{ background: 'var(--blue-600)' }}>✓</div>
              </div>
              <div className="notif-content">
                <div className="notif-text">
                  <strong>Admin Office</strong> marked your issue <em>"Broken projector in Room 201"</em> as resolved.
                </div>
                <div className="notif-time">Just now</div>
              </div>
              <div className="unread-dot" />
            </div>
            <div className="notif-item unread">
              <div className="notif-avatar" style={{ background: '#FFF3CD', color: '#856404' }}>
                SH
                <div className="notif-icon" style={{ background: '#F59E0B' }}>💬</div>
              </div>
              <div className="notif-content">
                <div className="notif-text">
                  <strong>Sakib Hasan</strong> commented: <em>"I'm facing the same problem in Block D."</em>
                </div>
                <div className="notif-time">12 min ago</div>
              </div>
              <div className="unread-dot" />
            </div>
            <div className="notif-item unread">
              <div className="notif-avatar" style={{ background: 'var(--teal-50)', color: 'var(--teal-400)' }}>
                MT
                <div className="notif-icon" style={{ background: 'var(--teal-400)' }}>👍</div>
              </div>
              <div className="notif-content">
                <div className="notif-text">
                  <strong>Maintenance Team</strong> is reviewing your water supply complaint. Expected fix by Friday.
                </div>
                <div className="notif-time">1 hour ago</div>
              </div>
              <div className="unread-dot" />
            </div>
            <div className="notif-item">
              <div className="notif-avatar" style={{ background: 'var(--gray-50)', color: 'var(--gray-600)' }}>
                RH
                <div className="notif-icon" style={{ background: 'var(--gray-400)' }}>👍</div>
              </div>
              <div className="notif-content">
                <div className="notif-text">
                  <strong>Rafi Hossain</strong> and <strong>12 others</strong> upvoted your library Wi-Fi issue.
                </div>
                <div className="notif-time">Yesterday</div>
              </div>
            </div>
            <div className="notif-item">
              <div className="notif-avatar" style={{ background: '#FBEAF0', color: '#993556' }}>
                NR
                <div className="notif-icon" style={{ background: '#D4537E' }}>📌</div>
              </div>
              <div className="notif-content">
                <div className="notif-text">
                  <strong>Admin</strong> pinned your post about the electrical fault in Lab 302.
                </div>
                <div className="notif-time">2 days ago</div>
              </div>
            </div>
          </div>

          <div className="rs-section">
            <div className="rs-section-title">
              Trending Issues
              <span className="see-all">This Week</span>
            </div>
            <div className="trend-item">
              <div className="trend-rank top">1</div>
              <div className="trend-icon" style={{ background: 'var(--amber-50)' }}>⚡</div>
              <div className="trend-info">
                <div className="trend-name">Electrical</div>
                <div className="trend-count">42 active issues</div>
              </div>
              <div className="trend-bar-wrap">
                <div className="trend-bar-bg"><div className="trend-bar-fill" style={{ width: '100%', background: 'var(--amber-200)' }} /></div>
              </div>
            </div>
            <div className="trend-item">
              <div className="trend-rank top">2</div>
              <div className="trend-icon" style={{ background: '#EEF6FF' }}>📡</div>
              <div className="trend-info">
                <div className="trend-name">Internet</div>
                <div className="trend-count">35 active issues</div>
              </div>
              <div className="trend-bar-wrap">
                <div className="trend-bar-bg"><div className="trend-bar-fill" style={{ width: '83%' }} /></div>
              </div>
            </div>
            <div className="trend-item">
              <div className="trend-rank top">3</div>
              <div className="trend-icon" style={{ background: 'var(--teal-50)' }}>💧</div>
              <div className="trend-info">
                <div className="trend-name">Water</div>
                <div className="trend-count">28 active issues</div>
              </div>
              <div className="trend-bar-wrap">
                <div className="trend-bar-bg"><div className="trend-bar-fill" style={{ width: '67%', background: 'var(--teal-400)' }} /></div>
              </div>
            </div>
            <div className="trend-item">
              <div className="trend-rank">4</div>
              <div className="trend-icon" style={{ background: '#F0F4F8' }}>🏫</div>
              <div className="trend-info">
                <div className="trend-name">Classroom</div>
                <div className="trend-count">19 active issues</div>
              </div>
              <div className="trend-bar-wrap">
                <div className="trend-bar-bg"><div className="trend-bar-fill" style={{ width: '45%' }} /></div>
              </div>
            </div>
            <div className="trend-item">
              <div className="trend-rank">5</div>
              <div className="trend-icon" style={{ background: '#FFF4E6' }}>🏠</div>
              <div className="trend-info">
                <div className="trend-name">Hostel</div>
                <div className="trend-count">14 active issues</div>
              </div>
              <div className="trend-bar-wrap">
                <div className="trend-bar-bg"><div className="trend-bar-fill" style={{ width: '33%' }} /></div>
              </div>
            </div>
          </div>

          <div className="rs-section" style={{ borderBottom: 'none' }}>
            <div className="rs-section-title">Announcements</div>
            <div className="announce-card">
              <div className="announce-tag">📢 New</div>
              <div className="announce-title">Scheduled Maintenance — April 15</div>
              <div className="announce-sub">Electrical grid in blocks A–C will be offline from 9AM–1PM.</div>
            </div>
            <div className="announce-card">
              <div className="announce-tag">🔧 Update</div>
              <div className="announce-title">Internet Upgrade Complete</div>
              <div className="announce-sub">Library Wi-Fi speed increased to 500 Mbps as of today.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default IssueFeed;
