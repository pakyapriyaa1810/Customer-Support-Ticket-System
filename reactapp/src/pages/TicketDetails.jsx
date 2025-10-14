import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getTicketById } from '../api';

export default function TicketDetails() {
  const { id } = useParams();
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTicket = async () => {
      try {
        const data = await getTicketById(id);
        setTicket(data);
      } catch (error) {
        console.error('Error fetching ticket:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchTicket();
  }, [id]);

  if (loading) return <div className="panel-card">Loading...</div>;
  if (!ticket) return <div className="panel-card">Ticket not found</div>;

  return (
    <div>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px'}}>
        <h1 className="page-header">Ticket Details</h1>
        <Link to="/tickets" className="btn-secondary">Back to Tickets</Link>
      </div>

      <div className="panel-card">
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px'}}>
          <div>
            <h3 style={{margin: '0 0 20px 0', color: 'var(--violet-800)'}}>Ticket Information</h3>
            
            <div style={{marginBottom: '15px'}}>
              <label style={{fontWeight: '600', color: 'var(--violet-700)'}}>Ticket Name:</label>
              <div style={{marginTop: '5px', fontSize: '1.1rem'}}>{ticket.title}</div>
            </div>

            <div style={{marginBottom: '15px'}}>
              <label style={{fontWeight: '600', color: 'var(--violet-700)'}}>Status:</label>
              <div style={{marginTop: '5px'}}>
                <span className={`status-badge status-${ticket.status.replace(' ', '-')}`}>
                  {ticket.status}
                </span>
              </div>
            </div>

            <div style={{marginBottom: '15px'}}>
              <label style={{fontWeight: '600', color: 'var(--violet-700)'}}>Category:</label>
              <div style={{marginTop: '5px'}}>{ticket.category || 'General'}</div>
            </div>

            <div style={{marginBottom: '15px'}}>
              <label style={{fontWeight: '600', color: 'var(--violet-700)'}}>Priority:</label>
              <div style={{marginTop: '5px'}}>{ticket.priority || 'Medium'}</div>
            </div>

            <div style={{marginBottom: '15px'}}>
              <label style={{fontWeight: '600', color: 'var(--violet-700)'}}>Agent:</label>
              <div style={{marginTop: '5px'}}>{ticket.agent || 'Unassigned'}</div>
            </div>
          </div>

          <div>
            <h3 style={{margin: '0 0 20px 0', color: 'var(--violet-800)'}}>Description</h3>
            <div style={{
              backgroundColor: '#f8f9fa', 
              padding: '15px', 
              borderRadius: '5px', 
              lineHeight: '1.6',
              minHeight: '200px'
            }}>
              {ticket.description || 'No description provided'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}