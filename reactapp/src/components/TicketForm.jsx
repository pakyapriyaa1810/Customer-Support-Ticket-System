import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


export default function TicketForm() {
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
    // demo: no backend. redirect to tickets.
    navigate("/tickets");
  }
  
  return (
    <div className="panel" style={{ maxWidth:900, margin:"0 auto" }}>
      <h2 style={{ marginTop: 0 }}>Create ticket</h2>
      <form onSubmit={submit}>
        <div className="field">
          <label>Title</label>
          <input 
            className="input" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} // FIXED HERE
            placeholder="Short summary" 
          />
        </div>

        <div className="field">
          <label>Description</label>
          <textarea 
            value={desc} 
            onChange={(e) => setDesc(e.target.value)} // FIXED HERE
            placeholder="Describe the issue in detail" 
          />
        </div>

        <div style={{ display:"flex", gap:12 }}>
          <div style={{ flex:1 }}>
            <div className="field">
              <label>Category</label>
              <select 
                className="input" 
                value={category} 
                onChange={(e) => setCategory(e.target.value)} // FIXED HERE
              >
                <option>General</option>
                <option>Account</option>
                <option>Billing</option>
                <option>Technical</option>
              </select>
            </div>
          </div>
          <div style={{ width:160 }}>
            <div className="field">
              <label>Priority</label>
              <select 
                className="input" 
                value={priority} 
                onChange={(e) => setPriority(e.target.value)} // FIXED HERE
              >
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
          {fileName && <div className="small">Selected: {fileName}</div>}
        </div>

        <div className="form-actions">
          <button className="btn-primary" type="submit">Create</button>
          <button type="button" className="btn-ghost" onClick={()=>navigate("/tickets")}>Cancel</button>
        </div>
      </form>
    </div>
  );
}
