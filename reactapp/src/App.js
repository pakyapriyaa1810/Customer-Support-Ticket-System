import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"; 
import "./main.css";
import { getTickets, createTicket, updateTicket, updateStatus, deleteTicket } from "./api";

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

const App = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(
        localStorage.getItem("isLoggedIn") === "true"
    );
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchTickets = async () => {
        try {
            setLoading(true);
            const data = await getTickets();
            setTickets(data);
        } catch (error) {
            console.error('Error fetching tickets:', error);
        } finally {
            setLoading(false);
        }
    };

    const addTicket = async (newTicket) => {
        try {
            const createdTicket = await createTicket(newTicket);
            setTickets(prev => [...prev, createdTicket]);
            return createdTicket;
        } catch (error) {
            console.error('Error creating ticket:', error);
            throw error;
        }
    };

    const handleUpdateTicket = async (id, updatedTicket) => {
        try {
            const updated = await updateTicket(id, updatedTicket);
            setTickets(prev => prev.map(t => t.id === id ? updated : t));
            return updated;
        } catch (error) {
            console.error('Error updating ticket:', error);
            throw error;
        }
    };

    const handleUpdateStatus = async (id, status) => {
        try {
            const updated = await updateStatus(id, status);
            setTickets(prev => prev.map(t => t.id === id ? updated : t));
            return updated;
        } catch (error) {
            console.error('Error updating status:', error);
            throw error;
        }
    };

    const handleDeleteTicket = async (id) => {
        try {
            await deleteTicket(id);
            setTickets(prev => prev.filter(t => t.id !== id));
        } catch (error) {
            console.error('Error deleting ticket:', error);
            throw error;
        }
    };

    useEffect(() => {
        if (isLoggedIn) {
            fetchTickets();
        }
    }, [isLoggedIn]);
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
                        <Route path="/home" element={<ProtectedRoute><Home tickets={tickets} loading={loading} /></ProtectedRoute>} /> 
                        <Route path="/tickets" element={<ProtectedRoute><Tickets tickets={tickets} onUpdateStatus={handleUpdateStatus} onDeleteTicket={handleDeleteTicket} loading={loading} /></ProtectedRoute>} />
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
   