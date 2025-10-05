// src/components/Sidebar.js
import React from "react";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const activeStyle = { background: "rgba(37,99,235,0.06)", color: "var(--accent-600)" };
  return (
    <aside className="sidebar panel">
      <nav>
        <ul className="nav-list">
          <li>
            <NavLink to="/dashboard" style={({isActive}) => isActive ? activeStyle : undefined}>🏠 Dashboard</NavLink>
          </li>
          <li>
            <NavLink to="/tickets" style={({isActive}) => isActive ? activeStyle : undefined}>🎟 Tickets</NavLink>
          </li>
          <li>
            <NavLink to="/tickets/new" style={({isActive}) => isActive ? activeStyle : undefined}>➕ New Ticket</NavLink>
          </li>
          <li>
            <NavLink to="/knowledge-base" style={({isActive}) => isActive ? activeStyle : undefined}>📚 Knowledge Base</NavLink>
          </li>
          <li>
            <NavLink to="/analytics" style={({isActive}) => isActive ? activeStyle : undefined}>📊 Analytics</NavLink>
          </li>
        </ul>
      </nav>
    </aside>
  );
}
