import React, { useState, useEffect } from 'react';
import { getTickets, updateStatus, addComment, deleteTicket } from '../api';

const TicketList = () => {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    loadTickets();
  }, []);

  const loadTickets = async () => {
    const data = await getTickets();
    setTickets(data);
  };

  const handleStatusUpdate = async (id, status) => {
    await updateStatus(id, status);
    loadTickets();
  };

  const handleAddComment = async (id) => {
    const comment = window.prompt('Enter comment:');
    if (comment) {
      await addComment(id, comment);
      loadTickets();
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete ticket?')) {
      await deleteTicket(id);
      loadTickets();
    }
  };

  return (
    <div>
      <h2>All Tickets</h2>
      {tickets.map(ticket => (
        <div key={ticket.id} style={{border: '1px solid #ccc', margin: '10px', padding: '10px'}}>
          <h3>{ticket.title}</h3>
          <p>{ticket.description}</p>
          <p>Category: {ticket.category}</p>
          <p>Status: {ticket.status}</p>
          {ticket.comments && ticket.comments.map((comment, idx) => (
            <div key={idx}>• {comment}</div>
          ))}
          <div>
            <button onClick={() => handleStatusUpdate(ticket.id, 'IN_PROGRESS')}>Mark In Progress</button>
            <button onClick={() => handleStatusUpdate(ticket.id, 'CLOSED')}>Close</button>
            <button onClick={() => handleAddComment(ticket.id)}>Add Comment</button>
            <button onClick={() => handleDelete(ticket.id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TicketList;