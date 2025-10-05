// src/components/Header.js
import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();
  const loggedIn = Boolean(localStorage.getItem("css_demo_logged_in"));

  const handleLogout = () => {
    localStorage.removeItem("css_demo_logged_in");
    navigate("/login");
  };

  return (
    <header className="header">
      <div className="brand">
        <div className="logo">CS</div>
        <div className="title">
          <div className="name">SupportSuite</div>
          <div className="tag">Customer Support Ticket System</div>
        </div>
      </div>

      <div className="header-actions">
        <div className="search" role="search" aria-label="Search">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M21 21l-4.35-4.35"
              stroke="#0f172a"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle
              cx="11"
              cy="11"
              r="6"
              stroke="#0f172a"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <input
            type="search"
            placeholder="Search tickets, users, IDs..."
            aria-label="Search tickets, users, IDs"
          />
        </div>

        <div style={{ width: 8 }} />

        {!loggedIn ? (
          <>
            <Link to="/login" className="btn btn-ghost">Login</Link>
            <Link to="/register" className="btn btn-primary">Register</Link>
          </>
        ) : (
          <div
            className="profile"
            style={{
              gap: 10,
              display: "flex",
              alignItems: "center"
            }}
          >
            <div className="avatar">
              <img
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80&auto=format&fit=crop"
                alt="User avatar"
                style={{ width: 40, height: 40, borderRadius: "50%", objectFit: "cover" }}
              />
            </div>

            <button className="btn btn-ghost" onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
