// src/pages/KnowledgeBase.js
import React, { useState } from "react";

export default function KnowledgeBase() {
  const [q, setQ] = useState("");
  const demoArticles = [
    { id: 1, title: "How to reset your password", excerpt: "Step-by-step guide for password reset." },
    { id: 2, title: "Understanding invoices", excerpt: "How invoices and payments are processed." },
    { id: 3, title: "SLA & escalation policy", excerpt: "What to expect and response times." },
  ];

  const filtered = demoArticles.filter(a => a.title.toLowerCase().includes(q.toLowerCase()) || a.excerpt.toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <div className="panel" style={{ marginBottom: 18 }}>
        <h2 style={{ marginTop: 0 }}>Knowledge Base</h2>
        <div style={{ display: "flex", gap: 8 }}>
          <input placeholder="Search articles..." value={q} onChange={e => setQ(e.target.value)} style={{ padding: 10, borderRadius: 8, border: "1px solid rgba(15,23,42,0.06)", flex: 1 }} />
        </div>
      </div>

      <div className="kb-list">
        {filtered.map(a => (
          <div key={a.id} className="kb-item panel">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontWeight: 700 }}>{a.title}</div>
                <div className="small">{a.excerpt}</div>
              </div>
              <button className="btn btn-ghost">Read</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
