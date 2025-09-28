import React, { useState } from "react";
import { createTicket } from "../api";
import { useNavigate } from "react-router-dom";

const TicketForm = ({ onTicketCreated }) => {
  const [form, setForm] = useState({ title: "", category: "", description: "" });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        await createTicket(form);
        setForm({ title: "", category: "", description: "" });
        onTicketCreated();
        navigate("/tickets"); 
    } catch (error) {
        console.error("Error creating ticket:", error);
        alert("Failed to create ticket.");
    }
  };

  return (
    <div className="ticket-form-container">
      <h2 className="form-title">
        ➕ Submit New Ticket
      </h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Ticket Title"
              className="form-input"
              required
            />
        </div>
        <div className="form-group">
            <input
              type="text"
              name="category"
              value={form.category}
              onChange={handleChange}
              placeholder="Category"
              className="form-input"
              required
            />
        </div>
        <div className="form-group">
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Description"
              className="form-textarea"
              required
            />
        </div>
        <button
          type="submit"
          className="form-submit-button"
        >
          Submit Ticket
        </button>
      </form>
    </div>
  );
};

export default TicketForm;