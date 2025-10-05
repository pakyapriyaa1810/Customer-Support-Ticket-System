// src/pages/Landing.js
import React from "react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="panel landing-hero">
      <div className="hero-left">
        <h1 className="h1">SupportSuite — Modern Customer Support</h1>
        <p className="lead">
          Deliver faster resolutions, measure SLA performance, and delight customers with a professional
          support experience. Built for teams of any size.
        </p>

        <div className="cta">
          <Link to="/register" className="btn btn-primary">Get Started</Link>
          <Link to="/login" className="btn btn-ghost">Sign In</Link>
        </div>

        <div className="form" style={{ marginTop: 28 }}>
          <div className="field">
            <label>Why SupportSuite?</label>
            <div className="small">Ticket lifecycle management, SLA tracking, knowledge base, and analytics — all in one elegant interface.</div>
          </div>
        </div>
      </div>

      <div style={{ flex: 1 }}>
        <div className="panel" style={{ height: 320, display: "flex", alignItems: "center", justifyContent: "center" }}>
          {/* Placeholder for marketing illustration */}
          <img alt="Illustration" src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1000&q=80&auto=format&fit=crop" style={{ maxWidth: "100%", borderRadius: 8, objectFit: "cover", height: "100%" }} />
        </div>
      </div>
    </div>
  );
}
