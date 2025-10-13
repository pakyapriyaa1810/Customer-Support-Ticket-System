import React, { useState, useEffect } from 'react';
import { getTickets, createTicket } from '../api';

const ApiTest = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const testConnection = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getTickets();
      setTickets(data);
      console.log('Backend connected successfully:', data);
    } catch (err) {
      setError('Failed to connect to backend: ' + err.message);
      console.error('Connection error:', err);
    } finally {
      setLoading(false);
    }
  };

  const testCreate = async () => {
    try {
      const newTicket = {
        title: 'Test Ticket',
        category: 'Technical',
        description: 'Testing frontend-backend connectivity',
        priority: 'Medium'
      };
      const created = await createTicket(newTicket);
      console.log('Ticket created:', created);
      testConnection(); // Refresh list
    } catch (err) {
      setError('Failed to create ticket: ' + err.message);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h3>Backend Connectivity Test</h3>
      <button onClick={testConnection} disabled={loading}>
        {loading ? 'Testing...' : 'Test Connection'}
      </button>
      <button onClick={testCreate} style={{ marginLeft: '10px' }}>
        Create Test Ticket
      </button>
      
      {error && <div style={{ color: 'red', margin: '10px 0' }}>[Error - You need to specify the message]</div>}
      
      <div style={{ marginTop: '20px' }}>
        <h4>Tickets ({tickets.length}):</h4>
        {tickets.map(ticket => (
          <div key={ticket.id} style={{ border: '1px solid #ccc', padding: '10px', margin: '5px 0' }}>
            <strong>{ticket.title}</strong> - {ticket.status}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ApiTest;
