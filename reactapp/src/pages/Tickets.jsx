import React, { useState } from "react";
import TicketList from "../components/TicketList";

export default function Tickets() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  // demo tickets inside TicketList will show if not provided.
  // You can pass a filtered array to TicketList later when hooking up backend.

  return (
    <div style={{ display:"grid", gap:18 }}>
      <div className="panel" style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <div>
          <h2 style={{ margin:0 }}>Tickets</h2>
          <div className="small">Manage requests and monitor SLA performance.</div>
        </div>

        <div style={{ display:"flex", gap:8, alignItems:"center" }}>
          <input 
            placeholder="Search tickets or IDs..." 
            value={query} 
            onChange={(e) => setQuery(e.target.value)} // FIXED HERE
            className="input" 
            style={{ width:260 }} 
          />
          <select 
            value={statusFilter} 
            onChange={(e) => setStatusFilter(e.target.value)} // FIXED HERE
            className="input" 
            style={{ width:160 }}
          >
            <option value="">All statuses</option>
            <option>Open</option>
            <option>Pending</option>
            <option>Closed</option>
          </select>
        </div>
      </div>

      <div className="tickets-grid">
        <div>
          <TicketList />
        </div>

        <aside>
          <div className="panel">
            <h4 style={{ marginTop:0 }}>Quick Filters</h4>
            <div style={{ display:"flex", flexDirection:"column", gap:8, marginTop:10 }}>
              <button className="btn-ghost">Unassigned</button>
              <button className="btn-ghost">Escalations</button>
              <button className="btn-ghost">SLA breaches</button>
            </div>
          </div>

          <div className="panel" style={{ marginTop:12 }}>
            <h4 style={{ marginTop:0 }}>Knowledge base</h4>
            <div className="small">Search helpful articles</div>
            <div style={{ marginTop:10 }}>
              <input placeholder="Search KB..." className="input" />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}