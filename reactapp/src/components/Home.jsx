import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home-container">
      <h1 className="home-title">
        Welcome to Customer Support Ticket System
      </h1>
      <p className="home-subtitle">
        Track, manage, and resolve customer issues seamlessly and efficiently.
      </p>
      <Link to="/new">
        <button className="create-ticket-button">
          ➕ Create New Ticket
        </button>
      </Link>
      <p style={{ marginTop: '30px', fontSize: '0.9rem', color: '#7f8c8d' }}>
        A unified platform for all your customer service needs.
      </p>
    </div>
  );
};

export default Home;