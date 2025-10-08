import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import axios from "axios";
import "./main.css";

// Components
import Header from "./components/Header";
import Footer from "./components/Footer";
import TicketForm from "./components/TicketForm";

// Pages
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Tickets from "./pages/Tickets";
import KnowledgeBase from "./pages/KnowledgeBase";
import Analytics from "./pages/Analytics";

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );
  const [tickets, setTickets] = useState([]);
  const [backendStatus, setBackendStatus] = useState("");

  // ✅ 1. Fetch all tickets from backend
  const fetchTickets = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/tickets");
      setTickets(response.data);
    } catch (error) {
      console.error("Error fetching tickets:", error);
    }
  };

  // ✅ 2. Add new ticket (POST)
  const addTicket = async (newTicket) => {
    try {
      const response = await axios.post("http://localhost:8080/api/tickets", newTicket);
      setTickets((prevTickets) => [...prevTickets, response.data]);
    } catch (error) {
      console.error("Error adding ticket:", error);
    }
  };

  // ✅ 3. Test backend connection (GET /api/hello)
  useEffect(() => {
    axios
      .get("http://localhost:8080/api/hello")
      .then((res) => setBackendStatus(res.data))
      .catch(() => setBackendStatus("Backend connection failed"));
  }, []);

  // ✅ 4. Load all tickets initially
  useEffect(() => {
    fetchTickets();
  }, []);

  // Login / Logout
  const handleLogin = () => {
    localStorage.setItem("isLoggedIn", "true");
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.setItem("isLoggedIn", "false");
    setIsLoggedIn(false);
  };

  // Protected Route
  const ProtectedRoute = ({ children }) => {
    if (!isLoggedIn) return <Navigate to="/login" replace />;
    return children;
  };



  return (
    <BrowserRouter>
      <div className="app-container">
        <Header isLoggedIn={isLoggedIn} onLogout={handleLogout} />

        <main className="main-content">
          {/* Backend status message for debugging */}
          <p style={{ textAlign: "center", color: "gray" }}>
            Backend: {backendStatus || "Connecting..."}
          </p>

          <Routes>
            {/* Public Routes */}
            <Route
              path="/"
              element={isLoggedIn ? <Navigate to="/home" /> : <Landing />}
            />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/register" element={<Register />} />
            <Route path="/knowledge-base" element={<KnowledgeBase />} />

            {/* Protected Routes */}
            <Route
              path="/home"
              element={
                <ProtectedRoute>
                  <Home tickets={tickets} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/tickets"
              element={
                <ProtectedRoute>
                  <Tickets tickets={tickets} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/tickets/new"
              element={
                <ProtectedRoute>
                  <TicketForm onTicketCreate={addTicket} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/analytics"
              element={
                <ProtectedRoute>
                  <Analytics />
                </ProtectedRoute>
              }
            />

            {/* Fallback */}
            <Route
              path="*"
              element={<Navigate to={isLoggedIn ? "/home" : "/"} />}
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
