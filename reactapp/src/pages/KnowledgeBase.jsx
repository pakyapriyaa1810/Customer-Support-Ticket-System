import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function KnowledgeBase({ userRole }) {
  const [q, setQ] = useState("");
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newQuestion, setNewQuestion] = useState("");
  const [newAnswer, setNewAnswer] = useState("");
  
  const [faqs, setFaqs] = useState([
    { id: 1, question: "How do I create a new ticket?", answer: "Click 'New Ticket' button, fill in title, description, select priority and department, then submit." },
    { id: 2, question: "How do I check my ticket status?", answer: "Go to Tickets page to view all your tickets and their current status (Open, In-Progress, Resolved, Closed)." },
    { id: 3, question: "What are the different user roles?", answer: "USER role can create and view tickets. ADMIN role has full CRUD operations including update status and delete tickets." },
    { id: 4, question: "How do I reset my password?", answer: "Contact your administrator or use the forgot password link on the login page." },
    { id: 5, question: "What ticket priorities are available?", answer: "Low, Medium, High, and Critical priorities are available when creating tickets." },
    { id: 6, question: "How do I add comments to tickets?", answer: "Open a ticket and use the comment section to add updates or additional information." },
    { id: 7, question: "Who can delete tickets?", answer: "Only users with ADMIN role can delete tickets. Regular users can only create and view." },
    { id: 8, question: "How do I contact support?", answer: "Create a new ticket with your issue details and our support team will respond based on priority level." }
  ]);

  const handleAddFaq = (e) => {
    e.preventDefault();
    if (newQuestion.trim() && newAnswer.trim()) {
      const newFaq = {
        id: Math.max(...faqs.map(f => f.id)) + 1,
        question: newQuestion.trim(),
        answer: newAnswer.trim()
      };
      setFaqs([...faqs, newFaq]);
      setNewQuestion("");
      setNewAnswer("");
      setShowAddForm(false);
    }
  };
  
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

        <div className="panel-card" style={{marginBottom: '30px'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px'}}>
                <h2 style={{margin: 0, color: 'var(--violet-800)'}}>Quick Answers - FAQ</h2>
                {userRole === 'Admin' && (
                    <button 
                        className="btn-primary" 
                        onClick={() => setShowAddForm(!showAddForm)}
                        style={{padding: '8px 15px'}}
                    >
                        {showAddForm ? 'Cancel' : 'Add FAQ'}
                    </button>
                )}
            </div>
            
            {showAddForm && userRole === 'Admin' && (
                <form onSubmit={handleAddFaq} style={{marginBottom: '20px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '5px'}}>
                    <div style={{marginBottom: '15px'}}>
                        <input
                            className="form-input"
                            placeholder="Enter question..."
                            value={newQuestion}
                            onChange={(e) => setNewQuestion(e.target.value)}
                            required
                        />
                    </div>
                    <div style={{marginBottom: '15px'}}>
                        <textarea
                            className="form-input"
                            placeholder="Enter answer..."
                            value={newAnswer}
                            onChange={(e) => setNewAnswer(e.target.value)}
                            rows="3"
                            required
                        />
                    </div>
                    <button type="submit" className="btn-primary" style={{marginRight: '10px'}}>Add FAQ</button>
                </form>
            )}
            {faqs.map(faq => (
                <div key={faq.id} style={{borderBottom: '1px solid #eee', paddingBottom: '15px', marginBottom: '15px'}}>
                    <div 
                        onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
                        style={{
                            cursor: 'pointer',
                            fontWeight: '600',
                            color: 'var(--violet-700)',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center'
                        }}
                    >
                        {faq.question}
                        <span style={{fontSize: '1.2rem'}}>{expandedFaq === faq.id ? '−' : '+'}</span>
                    </div>
                    {expandedFaq === faq.id && (
                        <div style={{marginTop: '10px', color: 'var(--text-muted)', lineHeight: '1.5'}}>
                            {faq.answer}
                        </div>
                    )}
                </div>
            ))}
        </div>

        <div className="ticket-grid" style={{gap: '15px', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))'}}>
            {filtered.map(a => (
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
