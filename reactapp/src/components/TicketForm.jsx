import React from "react";

function TicketForm() {
  return (
    <div className="ticket-form">
      <h2>Create New Ticket</h2>
      <form>
        <label>Title</label>
        <input type="text" placeholder="Enter ticket title" required />

        <label>Description</label>
        <textarea placeholder="Describe your issue" required></textarea>

        <label>Priority</label>
        <select>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
          <option>Critical</option>
        </select>

        <button type="submit">Submit Ticket</button>
      </form>
    </div>
  );
}

export default TicketForm;
