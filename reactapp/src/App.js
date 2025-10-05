// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";

import Landing from "./components/Landing";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";
import Tickets from "./components/Tickets";
import TicketForm from "./components/TicketForm";
import KnowledgeBase from "./components/KnowledgeBase";
import Analytics from "./components/Analytics";


function PrivateRoute({ children }) {
  const loggedIn = Boolean(localStorage.getItem("css_demo_logged_in"));
  return loggedIn ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <Router>
      <div className="app-shell">
        <Header />
        <div className="app-body">
          <Sidebar />
          <main className="app-main">
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route
                path="/dashboard"
                element={
                  <PrivateRoute>
                    <Dashboard />
                  </PrivateRoute>
                }
              />
              <Route
                path="/tickets"
                element={
                  <PrivateRoute>
                    <Tickets />
                  </PrivateRoute>
                }
              />
              <Route
                path="/tickets/new"
                element={
                  <PrivateRoute>
                    <TicketForm />
                  </PrivateRoute>
                }
              />
              <Route
                path="/knowledge-base"
                element={
                  <PrivateRoute>
                    <KnowledgeBase />
                  </PrivateRoute>
                }
              />
              <Route
                path="/analytics"
                element={
                  <PrivateRoute>
                    <Analytics />
                  </PrivateRoute>
                }
              />
                            <Route path="*" element={<Landing />} />
            </Routes>
          </main>
        </div>
        <Footer />
      </div>
    </Router>
  );
}
