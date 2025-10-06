import React from "react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="panel" style={{ display:"flex", gap:20, alignItems:"center", marginTop:12 }}>
      <div style={{ flex:1 }}>
        <h1 className="h1">SupportSuite — Customer support made delightful</h1>
        <p className="lead">Manage tickets, measure SLAs, and empower your support agents with a modern, focused workspace.</p>

        <div style={{ display:"flex", gap:12, marginTop:16 }}>
          <Link to="/register" className="btn-primary">Get started</Link>
          <Link to="/login" className="btn-ghost">Sign in</Link>
        </div>

        <div style={{ marginTop:20 }}>
          <div className="field">
            <label>Why SupportSuite</label>
            <div className="small">Unified ticketing, knowledge base, SLA monitoring and analytics — designed for speed and clarity.</div>
          </div>
        </div>
      </div>

      <div style={{ width:420 }}>
        <div className="panel" style={{ height:300, display:"grid", placeItems:"center" }}>
          <img alt="illustration" src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=60&auto=format&fit=crop" style={{ width:"100%", height:"100%", objectFit:"cover", borderRadius:12 }} />
        </div>
      </div>
    </div>
  );
}
