import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Tickets from "./pages/Tickets";
import TicketForm from "./components/TicketForm";
import KnowledgeBase from "./pages/KnowledgeBase";
import Analytics from "./pages/Analytics";

/*
  App-level demo auth:
  - localStorage key "css_logged_in" marks a demo authenticated session.
  - Replace with real auth when integrating.
*/

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    setIsAuthenticated(Boolean(localStorage.getItem("css_logged_in")));
  }, []);

  const handleLogin = () => {
    localStorage.setItem("css_logged_in", "1");
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("css_logged_in");
    setIsAuthenticated(false);
  };


  const Private = ({ children }) => {
    return isAuthenticated ? children : <Navigate to="/login" replace />;
  };

  return (
    <Router>
      <div className="app-shell">
        <Header isAuthenticated={isAuthenticated} onLogout={handleLogout} />
        <main className="app-main">
          <div className="container">
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login onLogin={handleLogin} />} />
              <Route path="/register" element={<Register onRegister={handleLogin} />} />

              <Route
                path="/home"
                element={
                  <Private>
                    <Home />
                  </Private>
                }
              />
              <Route
                path="/tickets"
                element={
                  <Private>
                    <Tickets />
                  </Private>
                }
              />
              <Route
                path="/tickets/new"
                element={
                  <Private>
                    <TicketForm />
                  </Private>
                }
              />
              <Route
                path="/knowledge"
                element={
                  <Private>
                    <KnowledgeBase />
                  </Private>
                }
              />
              <Route
                path="/analytics"
                element={
                  <Private>
                    <Analytics />
                  </Private>
                }
              />

              {/* fallback: if logged in send to /home, else landing */}
              <Route path="*" element={isAuthenticated ? <Navigate to="/home" /> : <Navigate to="/" />} />
            </Routes>
          </div>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
