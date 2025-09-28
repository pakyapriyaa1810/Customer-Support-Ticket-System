import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom"; // Ensure imports are here

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import TicketForm from "./components/TicketForm";
import TicketList from "./components/TicketList";
import Footer from "./components/Footer";

import { getTickets } from "./api";

const App = () => {
  const [tickets, setTickets] = useState([]);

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

  return (
    <BrowserRouter>
      {/* Use main CSS class for overall layout */}
      <div className="app-container"> 
        <Navbar />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/tickets"
              element={<TicketList tickets={tickets} refresh={fetchTickets} />}
            />
            <Route
              path="/new"
              element={<TicketForm onTicketCreated={fetchTickets} />}
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;