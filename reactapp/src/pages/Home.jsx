import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{ display:"grid", gap:18 }}>
      <div className="panel" style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <div>
          <div style={{ color:"var(--muted)", fontSize:13 }}>Overview</div>
          <h2 style={{ margin:0 }}>Welcome back — Support snapshot</h2>
        </div>
        <div style={{ display:"flex", gap:12 }}>
          <Link to="/tickets/new" className="btn-primary">Create Ticket</Link>
          <Link to="/tickets" className="btn-ghost">View Tickets</Link>
        </div>
      </div>

      <div className="grid-3">
        <div className="panel">
          <div style={{ color:"var(--muted)" }}>Open Tickets</div>
          <div style={{ fontSize:28, fontWeight:800 }}>128</div>
        </div>
        <div className="panel">
          <div style={{ color:"var(--muted)" }}>Avg. Response</div>
          <div style={{ fontSize:28, fontWeight:800 }}>3h 12m</div>
        </div>
        <div className="panel">
          <div style={{ color:"var(--muted)" }}>SLA Compliance</div>
          <div style={{ fontSize:28, fontWeight:800 }}>92%</div>
        </div>
      </div>

      <div className="panel">
        <h3 style={{ marginTop:0 }}>Recent Activity</h3>
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          <div className="ticket-item">
            <div>
              <div style={{ fontWeight:700 }}>TCK-201 — Customer can't login</div>
              <div className="ticket-meta">Billing • Sep 28</div>
            </div>
            <div className="badge high">Open</div>
          </div>

          <div className="ticket-item">
            <div>
              <div style={{ fontWeight:700 }}>TCK-198 — Invoice missing</div>
              <div className="ticket-meta">Billing • Sep 27</div>
            </div>
            <div className="badge medium">Pending</div>
          </div>
        </div>
      </div>
    </div>
  );
}
