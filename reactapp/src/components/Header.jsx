import React from "react";
import "./Header.css";

const Header = () => {
  return (
    <header className="support-header">
      <div className="header-container">
        <div className="logo">Customer Support Ticket System</div>

        <nav className="nav">
          <a href="#dashboard">Complains</a>
          <a href="#tickets">Tickets</a>
          <a href="#knowledgebase">Support Agent</a>
          <a href="#help">Help</a>
        </nav>

        <div className="header-user">
          <span className="user-name">Welcome, Customer</span>
          <button className="logout-btn">Logout</button>
        </div>
      </div>
    </header>
  );
};

export default Header;
