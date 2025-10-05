// src/pages/Tickets.js
import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Tickets() {
  // minimal client-side state for UI only (no backend)
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");

  // placeholder ticket array for UI demo. Replace with live data when integrating.
  const demoTickets = [
    { id: "TCK-3001", subject: "Login issue", status: "Open", priority: "High", meta: "Account" },
    { id: "TCK-3002", subject: "Billing discrepancy", status: "Pending", priority: "Medium", meta: "Billing" },
    { id: "TCK-3003", subject: "Feature request", status: "Closed", priority: "Low", meta: "Product" },
  ];

  const filtered = demoTickets.filter(t => {
    if (filter && t.status.toLowerCase() !== filter.toLowerCase()) return false;
    if (query && !(t.subject.toLowerCase().includes(query.toLowerCase()) || t.id.toLowerCase().includes(query.toLowerCase()))) return false;
    return true;
  });

  return (
    <div>
      <div className="panel" style={{ marginBottom: 18, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h2 style={{ margin: 0 }}>Tickets</h2>
          <div className="small">Manage support requests, triage, and track SLA</div>
        </div>

     
        <div style={{ display: "flex", gap: 8 }}>
          <input placeholder="Search tickets or IDs..." value={query} onChange={e => setQuery(e.target.value)} style={{ padding: 10, borderRadius: 8, border: "1px solid rgba(15,23,42,0.06)" }} />
          <select value={filter} onChange={e => setFilter(e.target.value)} style={{ padding: 10, borderRadius: 8, border: "1px solid rgba(15,23,42,0.06)" }}>
            <option value="">All statuses</option>
            <option>Open</option>
            <option>Pending</option>
            <option>Closed</option>
          </select>
          <Link to="/tickets/new" className="btn btn-primary">Create</Link>
        </div>
      </div>

      <div className="panel tickets-grid">
        <div>
          <div className="ticket-list">
            {filtered.map(t => (
              <div key={t.id} className="ticket-item">
                <div>
                  <div style={{ fontWeight: 700 }}>{t.subject}</div>
                  <div className="ticket-meta">{t.id} • {t.meta}</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                  <div className={`badge ${t.priority.toLowerCase()}`}>{t.priority}</div>
                  <div style={{ fontSize: 12, color: "var(--muted)" }}>{t.status}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside>
          <div className="panel" style={{ marginBottom: 12 }}>
            <h4 style={{ marginTop: 0 }}>Filters</h4>
            <div className="small">Quick filter by priority or status.</div>
            <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 8 }}>
              <button className="btn btn-ghost">Unassigned</button>
              <button className="btn btn-ghost">Escalations</button>
              <button className="btn btn-ghost">SLA breaches</button>
            </div>
          </div>

          <div className="panel">
            <h4 style={{ marginTop: 0 }}>Knowledge base</h4>
            <div className="small">Search helpful articles</div>
            <div style={{ marginTop: 12 }}>
              <input placeholder="Search KB..." style={{ padding: 8, borderRadius: 8, border: "1px solid rgba(15,23,42,0.06)" }} />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
