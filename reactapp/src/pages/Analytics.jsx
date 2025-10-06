import React from "react";

export default function Analytics() {
  return (
    <div style={{ display:"grid", gap:18 }}>
      <div className="panel">
        <h2 style={{ marginTop:0 }}>Analytics</h2>
        <div className="small">Ticket trends, SLA compliance and team performance at a glance.</div>
      </div>

      <div className="grid-3">
        <div className="panel">
          <div style={{ color:"var(--muted)" }}>Tickets (30d)</div>
          <div style={{ fontSize:28, fontWeight:800 }}>1,248</div>
          <div className="small">Volume over the last 30 days</div>
        </div>

        <div className="panel">
          <div style={{ color:"var(--muted)" }}>Resolution Rate</div>
          <div style={{ fontSize:28, fontWeight:800 }}>87%</div>
          <div className="small">Closed within SLA</div>
        </div>

        <div className="panel">
          <div style={{ color:"var(--muted)" }}>Avg. Time to Resolve</div>
          <div style={{ fontSize:28, fontWeight:800 }}>18h 36m</div>
          <div className="small">Average resoluton time</div>
        </div>
      </div>

      <div className="panel">
        <h3 style={{ marginTop:0 }}>Reports</h3>
        <div className="small">Placeholder area for charts (Integrate charting libs like Chart.js / Recharts when connecting data).</div>
      </div>
    </div>
  );
}
