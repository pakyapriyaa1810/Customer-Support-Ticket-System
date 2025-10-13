import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function KnowledgeBase() {
  const [q, setQ] = useState("");
  const articles = [
    { id:1, title:"How to Reset Account Password", excerpt:"A step-by-step guide to securely resetting your password.", category: "Account" },
    { id:2, title:"Understanding Your Invoices", excerpt:"Where to check invoices, payment history, and subscription details.", category: "Billing" },
    { id:3, title:"Support Service Level Agreement (SLA)", excerpt:"Our official support response times and escalation rules.", category: "General" },
    { id:4, title:"Troubleshooting Common Connection Errors", excerpt:"Guide to fixing network issues and technical hiccups.", category: "Technical" },
  ];
  
  const filtered = articles.filter(a => 
    a.title.toLowerCase().includes(q.toLowerCase()) || 
    a.excerpt.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div>
        <h1 className="page-header">Knowledge Base</h1>
        
        <div className="panel-card" style={{marginBottom: '30px'}}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{fontSize: '1.1rem', color: 'var(--text-muted)'}}>
                    Find quick answers to common questions
                </div>
                <input 
                    className="form-input" 
                    placeholder="Search articles..." 
                    value={q} 
                    onChange={(e) => setQ(e.target.value)} 
                    style={{ width: '300px' }} 
                />
            </div>
        </div>

        <div className="ticket-grid" style={{gap: '15px', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))'}}>
            {filtered.map(a => (
                // Article card is a panel-card
                <Link to="#" key={a.id} className="panel-card" style={{textDecoration: 'none', borderLeft: '4px solid #2ecc71'}}>
                    <h3 className="ticket-title" style={{margin: 0}}>{a.title}</h3>
                    <div style={{fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '5px'}}>{a.excerpt}</div>
                    <div style={{fontSize: '0.8rem', fontWeight: 600, color: 'var(--primary)', marginTop: '10px'}}>{a.category}</div>
                </Link>
            ))}
           
            {filtered.length === 0 && <div className="panel-card" style={{gridColumn: '1 / -1', textAlign: 'center'}}>No articles found.</div>}
        </div>
    </div>
  );
}
