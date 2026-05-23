import { useEffect, useState } from 'react';

function Overview() {
  const [stats, setStats] = useState({ total: 0, resolved: 0, inProgress: 0, pending: 0, remaining: 0, users: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadOverview() {
      try {
        const response = await fetch('/api/overview', { signal: controller.signal });
        if (!response.ok) {
          throw new Error('Unable to load overview data.');
        }

        const data = await response.json();
        setStats(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Unexpected error.');
        }
      } finally {
        setLoading(false);
      }
    }

    loadOverview();
    return () => controller.abort();
  }, []);

  const progress = stats.total ? Math.round((stats.resolved / stats.total) * 100) : 0;
  const pendingPercent = stats.total ? Math.round((stats.pending / stats.total) * 100) : 0;
  const inProgressPercent = stats.total ? Math.round((stats.inProgress / stats.total) * 100) : 0;
  const resolvedPercent = stats.total ? Math.round((stats.resolved / stats.total) * 100) : 0;
  const statusRows = [
    { label: 'Pending', value: stats.pending, color: '#f59e0b' },
    { label: 'In progress', value: stats.inProgress, color: '#3b82f6' },
    { label: 'Resolved', value: stats.resolved, color: '#10b981' },
  ];

  return (
    <section className="page-panel overview-page">
      <div className="section-header">
        <h1>Campus Issue Overview</h1>
        <p>See how many reports are open, how many are resolved, and the overall progress for your campus support team.</p>
      </div>
      <div className="overview-graph-panel">
        <div className="overview-graph-title">Issue volume distribution</div>
        <div className="overview-graph-track">
          <div className="overview-graph-segment segment-pending" style={{ width: `${pendingPercent}%` }} />
          <div className="overview-graph-segment segment-progress" style={{ width: `${inProgressPercent}%` }} />
          <div className="overview-graph-segment segment-resolved" style={{ width: `${resolvedPercent}%` }} />
        </div>
        <div className="overview-graph-legend">
          <span className="overview-legend-item"><span className="legend-dot pending" />Pending</span>
          <span className="overview-legend-item"><span className="legend-dot progress" />In progress</span>
          <span className="overview-legend-item"><span className="legend-dot resolved" />Resolved</span>
        </div>
      </div>

      {loading ? (
        <div className="overview-loading">Loading overview...</div>
      ) : error ? (
        <div className="overview-error">{error}</div>
      ) : (
        <>
          <div className="overview-grid">
            <div className="overview-card">
              <p className="overview-card-label">Total issues reported</p>
              <p className="overview-card-value">{stats.total}</p>
            </div>
            <div className="overview-card">
              <p className="overview-card-label">Solved issues</p>
              <p className="overview-card-value">{stats.resolved}</p>
            </div>
            <div className="overview-card">
              <p className="overview-card-label">Remaining work</p>
              <p className="overview-card-value">{stats.remaining}</p>
            </div>
            <div className="overview-card">
              <p className="overview-card-label">Active users</p>
              <p className="overview-card-value">{stats.users}</p>
            </div>
          </div>

          <div className="overview-summary">
            <div className="overview-summary-panel">
              <div className="overview-summary-title">Resolution progress</div>
              <p className="overview-summary-copy">{progress}% of reported issues are marked as resolved.</p>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${progress}%` }} />
              </div>
            </div>
            <div className="overview-summary-panel overview-summary-secondary">
              <div className="overview-summary-title">Status breakdown</div>
              <div className="overview-chart">
                {statusRows.map((row) => {
                  const percent = stats.total ? Math.round((row.value / stats.total) * 100) : 0;
                  return (
                    <div key={row.label} className="bar-row">
                      <span className="bar-label">{row.label}</span>
                      <div className="bar-track">
                        <div className="bar-fill" style={{ width: `${percent}%`, backgroundColor: row.color }} />
                      </div>
                      <strong>{row.value}</strong>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default Overview;
