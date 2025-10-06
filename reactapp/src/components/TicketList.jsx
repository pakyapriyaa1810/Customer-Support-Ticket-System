import React from "react";
import { Link } from "react-router-dom";


export default function TicketList({ tickets = [] }) {
  const demo = tickets.length ? tickets : [
    { id: "TCK-1001", subject: "Unable to login", status: "Open", priority: "High", meta: "Account" },
    { id: "TCK-1002", subject: "Invoice mismatch", status: "Pending", priority: "Medium", meta: "Billing" },
    { id: "TCK-1003", subject: "Feature request", status: "Closed", priority: "Low", meta: "Product" },
  ];

  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
        <h3 style={{ margin: 0 }}>Tickets</h3>
        <Link to="/tickets/new" className="btn-primary">New Ticket</Link>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {demo.map(t => (
          <div key={t.id} className="ticket-item">
            <div>
              <div style={{ fontWeight:700 }}>{t.subject}</div>
              <div className="ticket-meta">{t.id} • {t.meta}</div>
            </div>

            <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:8 }}>
              <div className={`badge ${t.priority.toLowerCase()}`}>{t.priority}</div>
              <div style={{ fontSize:13, color:"var(--muted)" }}>{t.status}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
