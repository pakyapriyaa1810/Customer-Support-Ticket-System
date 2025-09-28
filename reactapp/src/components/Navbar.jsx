import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-title">
        🎫 Ticket System
      </Link>
      <div className="nav-links">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/tickets" className="nav-link">Tickets</Link>
        <Link to="/new" className="nav-link">Create Ticket</Link>
      </div>
    </nav>
  );
};

export default Navbar;