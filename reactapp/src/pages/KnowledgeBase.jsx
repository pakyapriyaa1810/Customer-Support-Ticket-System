import React, { useState } from "react";

/* This is a pages variant (same look & feel as earlier KB component) */
export default function KnowledgeBase() {
  const [q, setQ] = useState("");
  const articles = [
    { id:1, title:"Reset password", excerpt:"How to reset your account password." },
    { id:2, title:"View invoices", excerpt:"Where to check invoices & payments." },
    { id:3, title:"SLA policy", excerpt:"Our support SLA and escalation rules." },
  ];
  const filtered = articles.filter(a => a.title.toLowerCase().includes(q.toLowerCase()) || a.excerpt.toLowerCase().includes(q.toLowerCase()));

  return (
    <div style={{ display:"grid", gap:18 }}>
      <div className="panel">
        <h2 style={{ marginTop:0 }}>Knowledge Base</h2>
        <div className="small">Find quick answers to common questions</div>
        <div style={{ marginTop:12 }}>
          <input 
            className="input" 
            placeholder="Search articles..." 
            value={q} 
            onChange={(e) => setQ(e.target.value)} // FIXED: Replaced invalid syntax with correct arrow function
          />
        </div>
      </div>

      <div className="kb-grid">
        {filtered.map(a => (
          <div key={a.id} className="panel">
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div>
                <div style={{ fontWeight:700 }}>{a.title}</div>
                <div className="small">{a.excerpt}</div>
              </div>
              <button className="btn-ghost">Read</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}