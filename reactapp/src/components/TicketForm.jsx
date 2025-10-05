// src/pages/TicketForm.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function TicketForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("General");
  const [priority, setPriority] = useState("Medium");
  const [file, setFile] = useState(null);
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  const handleFile = (e) => setFile(e.target.files?.[0] ?? null);

  const submit = (e) => {
    e.preventDefault();
    if (!title || !description) {
      setErr("Please provide a title and description");
      return;
    }
    // Demo: just navigate back to tickets; replace with API call in real app
    navigate("/tickets");
  };

  return (
    <div className="panel" style={{ maxWidth: 820, margin: "0 auto" }}>
      <h2 style={{ marginTop: 0 }}>Create Ticket</h2>
      <form onSubmit={submit}>
        <div className="field">
          <label>Title</label>
          <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Short summary of the issue" />
        </div>

        <div className="field">
          <label>Description</label>
          <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Detailed description" />
        </div>

        <div className="form-row">
          <div style={{ flex: 1 }}>
            <div className="field">
              <label>Category</label>
              <select value={category} onChange={e => setCategory(e.target.value)}>
                <option>General</option>
                <option>Account</option>
                <option>Billing</option>
                <option>Technical</option>
              </select>
            </div>
          </div>

          <div style={{ width: 160 }}>
            <div className="field">
              <label>Priority</label>
              <select value={priority} onChange={e => setPriority(e.target.value)}>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
                <option>Critical</option>
              </select>
            </div>
          </div>
        </div>

        <div className="field">
          <label>Attachment</label>
          <input type="file" onChange={handleFile} />
          <div className="small">{file ? `Selected: ${file.name}` : "Supported: PNG, JPG, PDF (client-side only)"}</div>
        </div>

        {err && <div style={{ color: "var(--danger)", marginBottom: 12 }}>{err}</div>}

        <div className="form-btns">
          <button className="btn btn-primary" type="submit">Create</button>
          <button type="button" className="btn btn-ghost" onClick={() => navigate("/tickets")}>Cancel</button>
        </div>
      </form>
    </div>
  );
}
