// src/pages/Analytics.js
import React from "react";

export default function Analytics() {
  return (
    <div style={{ display: "grid", gap: 18 }}>
      <div className="panel">
        <h2 style={{ marginTop: 0 }}>Analytics</h2>
        <div className="small">Overview of ticket trends, SLA performance and agent metrics.</div>
      </div>

      <div className="analytics-grid">
        <div className="panel metric">
          <div style={{ color: "var(--muted)", fontSize: 13 }}>Tickets (30d)</div>
          <div style={{ fontSize: 22, fontWeight: 800 }}>1,248</div>
          <div className="small">Volume over the last 30 days</div>
        </div>

        <div className="panel metric">
          <div style={{ color: "var(--muted)", fontSize: 13 }}>Resolution Rate</div>
          <div style={{ fontSize: 22, fontWeight: 800 }}>87%</div>
          <div className="small">Closed within SLA</div>
        </div>

        <div className="panel metric">
          <div style={{ color: "var(--muted)", fontSize: 13 }}>Avg. Time to Resolve</div>
          <div style={{ fontSize: 22, fontWeight: 800 }}>18h 36m</div>
          <div className="small">Average resolution time</div>
        </div>
      </div>

      <div className="panel">
        <h3 style={{ marginTop: 0 }}>Reports</h3>
        <div className="small">Placeholders for charts and report builder (connect charting libraries when integrating).</div>
      </div>
    </div>
  );
}
