import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <div className="logo">Support System</div>
      <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/tickets">Tickets</Link>
        <Link to="/knowledge-base">Knowledge Base</Link>
        <Link to="/analytics">Analytics</Link>
      </nav>
    </header>
  );
}

export default Header;
