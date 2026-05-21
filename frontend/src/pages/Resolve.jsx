function Resolve() {
  return (
    <section className="page-panel content-page">
      <div className="section-header">
        <h1>Issue Resolution</h1>
        <p>Track how reported issues are being resolved across campus.</p>
      </div>
      <div className="content-grid">
        <div className="content-card">
          <h2>Pending Work</h2>
          <p>Open issues are routed to maintenance teams immediately. You will see updates as the status changes.</p>
        </div>
        <div className="content-card">
          <h2>Resolved Reports</h2>
          <p>When work is complete, issue status changes to resolved so students can confirm the repair.</p>
        </div>
      </div>
    </section>
  );
}

export default Resolve;
