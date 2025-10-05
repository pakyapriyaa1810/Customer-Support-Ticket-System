// src/pages/Dashboard.js
import React from "react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div style={{ display: "grid", gap: 18 }}>
      <div className="panel" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ color: "var(--muted)", fontSize: 14 }}>Overview</div>
          <h2 style={{ margin: 0 }}>Welcome back — here's your support snapshot</h2>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <Link to="/tickets/new" className="btn btn-primary">Create Ticket</Link>
          <Link to="/tickets" className="btn btn-ghost">View Tickets</Link>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
        <div className="panel metric">
          <div style={{ color: "var(--muted)", fontSize: 13 }}>Open Tickets</div>
          <div style={{ fontSize: 28, fontWeight: 800 }}>128</div>
        </div>
        <div className="panel metric">
          <div style={{ color: "var(--muted)", fontSize: 13 }}>Avg. Response</div>
          <div style={{ fontSize: 28, fontWeight: 800 }}>2h 12m</div>
        </div>
        <div className="panel metric">
          <div style={{ color: "var(--muted)", fontSize: 13 }}>SLA Compliance</div>
          <div style={{ fontSize: 28, fontWeight: 800 }}>93%</div>
        </div>
      </div>

      <div className="panel">
        <h3 style={{ marginTop: 0 }}>Recent activity</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div className="ticket-item">
            <div>
              <div style={{ fontWeight: 700 }}>TCK-314 — Unable to access account</div>
              <div className="ticket-meta">Customer • Billing • Sep 30</div>
            </div>
            <div className="badge open">Open</div>
          </div>

          <div className="ticket-item">
            <div>
              <div style={{ fontWeight: 700 }}>TCK-313 — Invoice mismatch</div>
              <div className="ticket-meta">Customer • Billing • Sep 29</div>
            </div>
            <div className="badge medium">Pending</div>
          </div>
        </div>
      </div>
    </div>
  );
}
