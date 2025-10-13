import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function TicketForm({ onTicketCreate }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [category, setCategory] = useState("General");
  const [priority, setPriority] = useState("Medium");
  const [fileName, setFileName] = useState(null);
  const navigate = useNavigate();

  function handleFile(e) {
    const f = e.target.files?.[0];
    setFileName(f ? f.name : null);
  }

  function submit(e) {
    e.preventDefault();
    if (!title || !desc) {
      alert("Please provide title and description.");
      return;
    }

    const newTicket = {
      title,
      description: desc,
      category,
      priority,
      attachment: fileName || null,
    };

    onTicketCreate(newTicket);
    alert(`Ticket "${title}" created successfully!`);
    navigate("/tickets");
  }

  return (
    <div className="panel-card" style={{ maxWidth: 900, margin: "0 auto" }}>
      <h2 style={{ fontSize: "2rem", fontWeight: 800, marginTop: 0 }}>Create Ticket</h2>

      <form onSubmit={submit}>
        <div className="form-group">
          <label>Title</label>
          <input
            className="form-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Short summary of the issue"
          />
        </div>



        <div className="form-group">
          <label>Description</label>
          <textarea
            className="form-textarea"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="Describe the issue in detail"
          />
        </div>

        <div style={{ display: "flex", gap: 15 }}>
          <div style={{ flex: 1 }} className="form-group">
            <label>Category</label>
            <select
              className="form-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>General</option>
              <option>Account</option>
              <option>Billing</option>
              <option>Technical</option>
            </select>
          </div>

          <div style={{ flex: 1 }} className="form-group">
            <label>Priority</label>
            <select
              className="form-select"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
              <option>Critical</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          
          {fileName && (
            <div
              style={{
                fontSize: "0.9rem",
                color: "var(--primary)",
                marginTop: "5px",
              }}
            >
              Selected: {fileName}
            </div>
          )}
        </div>

        <div style={{ display: "flex", gap: 15, marginTop: "20px" }}>
          <button className="btn-primary" type="submit" style={{ flex: 1 }}>
            Create Ticket
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => navigate("/home")}
            style={{ flex: 1 }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
