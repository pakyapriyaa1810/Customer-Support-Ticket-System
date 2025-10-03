import React from "react";
import { updateStatus, addComment, deleteTicket } from "../api";

const TicketList = ({ tickets, refresh }) => {
  const handleStatusUpdate = async (id, status) => {
    try {
      await updateStatus(id, status);
      refresh();
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const handleAddComment = async (id) => {
    const comment = window.prompt("Enter your comment:");
    if (comment) {
      try {
        await addComment(id, comment);
        refresh();
      } catch (error) {
        console.error("Error adding comment:", error);
      }
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this ticket?")) {
      try {
        await deleteTicket(id);
        refresh();
      } catch (error) {
        console.error("Error deleting ticket:", error);
      }
    }
  };

  return (
    <div className="ticket-list-container">
      <h2>All Tickets</h2>
      {tickets.map((ticket) => (
        <div key={ticket.id} className="ticket-card">
          <h3>{ticket.title}</h3>
          <p><strong>Category:</strong> {ticket.category}</p>
          <p><strong>Description:</strong> {ticket.description}</p>
          <p><strong>Status:</strong> {ticket.status}</p>
          
          {ticket.comments && ticket.comments.length > 0 && (
            <div className="comments">
              <strong>Comments:</strong>
              {ticket.comments.map((comment, index) => (
                <p key={index}>{comment}</p>
              ))}
            </div>
          )}
          
          <div className="ticket-actions">
            {ticket.status === "OPEN" && (
              <button onClick={() => handleStatusUpdate(ticket.id, "IN_PROGRESS")}>
                Mark In Progress
              </button>
            )}
            {ticket.status !== "CLOSED" && (
              <button onClick={() => handleStatusUpdate(ticket.id, "CLOSED")}>
                Close
              </button>
            )}
            <button onClick={() => handleAddComment(ticket.id)}>
              Add Comment
            </button>
            <button onClick={() => handleDelete(ticket.id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TicketList;