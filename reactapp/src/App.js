import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { getTickets, createTicket, updateStatus, deleteTicket, setAuthToken } from "./api";
import './App.css';
import './index.css';

import Header from "./components/Header";
import Footer from "./components/Footer";
import TicketForm from "./components/TicketForm";
import ApiTest from "./components/ApiTest";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Tickets from "./pages/Tickets";
import KnowledgeBase from "./pages/KnowledgeBase";
import Analytics from "./pages/Analytics";
import TicketDetails from "./pages/TicketDetails";
import ChatBox from "./components/ChatBox";

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const [userRole, setUserRole] = useState(localStorage.getItem("userRole") || "User");
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('userRole');
    if (token) {
      setAuthToken(token);
      setIsLoggedIn(true);
      setUserRole(role || "User");
    }
  }, []);

  const fetchTickets = async () => {
    try {
      const data = await getTickets();
      setTickets(data);
    } catch (error) {
      console.error("Error fetching tickets:", error);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const addTicket = async (newTicket) => {
    try {
      const ticket = await createTicket(newTicket);
      setTickets(prevTickets => [ticket, ...prevTickets]);
    } catch (error) {
      console.error("Error adding ticket:", error);
    }
  };

  const updateTicketStatus = async (id, newStatus) => {
    try {
      await updateStatus(id, newStatus);
      const currentUserEmail = localStorage.getItem('userEmail');
      setTickets(prevTickets => 
        prevTickets.map(ticket => 
          ticket.id === id ? { 
            ...ticket, 
            status: newStatus,
            agent: userRole === 'Admin' ? currentUserEmail : ticket.agent
          } : ticket
        )
      );
    } catch (error) {
      console.error("Error updating ticket status:", error);
    }
  };

  const deleteTicketHandler = async (id) => {
    try {
      await deleteTicket(id);
      setTickets(prevTickets => prevTickets.filter(ticket => ticket.id !== id));
    } catch (error) {
      console.error("Error deleting ticket:", error);
    }
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    setUserRole(localStorage.getItem('userRole') || "User");
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userRole');
    setAuthToken(null);
    setIsLoggedIn(false);
    setUserRole("User");
  };

  const ProtectedRoute = ({ children }) => {
    if (!isLoggedIn) return <Navigate to="/login" replace />;
    return children;
  };

 
  return (
    <BrowserRouter>
      <div className="app-container">
        <Header isLoggedIn={isLoggedIn} onLogout={handleLogout} />
        <main className="main-content">


          <Routes>
            <Route path="/" element={isLoggedIn ? <Navigate to="/home" /> : <Landing />} />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/register" element={<Register />} />
            <Route path="/knowledge-base" element={<KnowledgeBase userRole={userRole} />} />
            <Route path="/test" element={<ApiTest />} />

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
                  <Tickets 
                    tickets={tickets} 
                    onStatusChange={updateTicketStatus}
                    onDelete={deleteTicketHandler}
                    userRole={userRole}
                  />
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
            <Route
              path="/tickets/:id"
              element={
                <ProtectedRoute>
                  <TicketDetails />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<Navigate to={isLoggedIn ? "/home" : "/"} />} />
          </Routes>
        </main>
        <Footer />
        {isLoggedIn && userRole !== 'ADMIN' && <ChatBox />}
      </div>
    </BrowserRouter>
  );
};

export default App;
