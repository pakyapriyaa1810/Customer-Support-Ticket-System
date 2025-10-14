import React from 'react';
import { Link } from 'react-router-dom';

export default function TicketList({ tickets, isDashboard = false, onStatusChange, onDelete, userRole = "User" }) {

  if (!tickets || tickets.length === 0) {
    return (
      <div className="panel-card" style={{ textAlign: 'center', padding: '50px', color: 'var(--violet-600)' }}>
        No tickets found.
      </div>
    );
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this ticket?')) {
      onDelete?.(id);
    }
  };

  const handleStatusChange = (id, newStatus) => {
    onStatusChange?.(id, newStatus);
  };

  return (
    <div className="ticket-grid" style={isDashboard ? { gridTemplateColumns: '1fr' } : {}}>
      {tickets.map((ticket) => (
        <div
          key={ticket.id}
          className="panel-card ticket-card"
          style={isDashboard ? { marginBottom: '10px', padding: '15px' } : {}}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
            <h4 className="ticket-title" style={{ margin: 0 }}>{ticket.title}</h4>
            <span className={`status-badge status-${ticket.status.replace(' ', '-')}`}>
              {ticket.status}
            </span>
          </div>

          <div style={{ fontSize: '0.9rem', color: 'var(--violet-600)', marginBottom: '10px' }}>
            ID: {ticket.id} | Category: {ticket.category || 'General'}
          </div>

          {/* Hide actions on dashboard view */}
          {!isDashboard && (
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',


                alignItems: 'center',
                marginTop: '15px',
                borderTop: '1px solid #eee',
                paddingTop: '10px',
              }}
            >
              {userRole === "Admin" && (
                <select
                  className="form-select"
                  value={ticket.status}
                  onChange={(e) => handleStatusChange(ticket.id, e.target.value)}
                  style={{ padding: '8px', width: '150px' }}
                  disabled={!onStatusChange}
                >
                  <option value="Open">Open</option>
                  <option value="In-Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                  <option value="Closed">Closed</option>
                </select>
              )}

              <Link to={`/tickets/${ticket.id}`} className="btn-secondary" style={{ padding: '8px 12px' }}>
                View Details
              </Link>

              {userRole === "Admin" && (
                <button
                  className="btn-secondary"
                  onClick={() => handleDelete(ticket.id)}
                  style={{ color: 'var(--danger)', border: 'none' }}
                >
                  Delete
                </button>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
