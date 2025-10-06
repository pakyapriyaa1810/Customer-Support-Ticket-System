import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"; 
import "./main.css";

// Components and Layout
import Header from "./components/Header"; // Renamed
import Footer from "./components/Footer";
import TicketForm from "./components/TicketForm";

// Pages (Renamed)
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home"; // Dashboard is now Home
import Tickets from "./pages/Tickets";
import KnowledgeBase from "./pages/KnowledgeBase";
import Analytics from "./pages/Analytics";

// Mock ticket data with localStorage persistence
const getStoredTickets = () => {
    const stored = localStorage.getItem('tickets');
    return stored ? JSON.parse(stored) : [
        { id: 1001, title: "Database connection failed", status: "Open", priority: "High", date: "2025-10-01", agent: "Unassigned" },
        { id: 1002, title: "Email notification error", status: "In-Progress", priority: "Medium", date: "2025-10-02", agent: "Jane Doe" },
        { id: 1003, title: "Password reset loop", status: "Resolved", priority: "Low", date: "2025-10-03", agent: "John Smith" },
        { id: 1004, title: "Login screen UI bug", status: "Open", priority: "Critical", date: "2025-10-04", agent: "Unassigned" },
        { id: 1005, title: "Invoice download error", status: "Closed", priority: "Medium", date: "2025-10-05", agent: "Alice Johnson" },
    ];
};

const saveTickets = (tickets) => {
    localStorage.setItem('tickets', JSON.stringify(tickets));
};

const App = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(
        localStorage.getItem("isLoggedIn") === "true"
    );
    const [tickets, setTickets] = useState([]);

    const fetchTickets = () => {
        const data = getStoredTickets();
        setTickets(data);
    };

    const addTicket = (newTicket) => {
        const updatedTickets = [...tickets, {
            ...newTicket,
            id: Math.max(...tickets.map(t => t.id), 1000) + 1,
            status: "Open",
            agent: "Unassigned",
            date: new Date().toISOString().split('T')[0]
        }];
        setTickets(updatedTickets);
        saveTickets(updatedTickets);
    };

    useEffect(() => {
        fetchTickets();
    }, []);
    
    useEffect(() => {
        if (tickets.length > 0) {
            saveTickets(tickets);
        }
    }, [tickets]);
    const handleLogin = () => {
        localStorage.setItem("isLoggedIn", "true");
        setIsLoggedIn(true);
    };

    const handleLogout = () => {
        localStorage.setItem("isLoggedIn", "false");
        setIsLoggedIn(false);
    };
    
    // Protected Route Wrapper
    const ProtectedRoute = ({ children }) => {
        if (!isLoggedIn) {
            // Redirect to Login if not authenticated
            return <Navigate to="/login" replace />; 
        }
        return children;
    };

    return (
        <BrowserRouter>
            <div className="app-container"> 
                <Header isLoggedIn={isLoggedIn} onLogout={handleLogout} />

                <main className="main-content">
                    <Routes>
                        {/* Public Routes */}
                        <Route path="/" element={isLoggedIn ? <Navigate to="/home" /> : <Landing />} />
                        <Route path="/login" element={<Login onLogin={handleLogin} />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/knowledge-base" element={<KnowledgeBase />} />

                        {/* Protected Routes */}
                        {/* Dashboard is now Home */}
                        <Route path="/home" element={<ProtectedRoute><Home tickets={tickets} /></ProtectedRoute>} /> 
                        <Route path="/tickets" element={<ProtectedRoute><Tickets tickets={tickets} /></ProtectedRoute>} />
                        <Route path="/tickets/new" element={<ProtectedRoute><TicketForm onTicketCreate={addTicket} /></ProtectedRoute>} />
                        <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
                        
                        {/* Fallback */}
                        <Route path="*" element={<Navigate to={isLoggedIn ? "/home" : "/"} />} />
                    </Routes>
                </main>

                <Footer />
            </div>
        </BrowserRouter>
    );
};

export default App;
   