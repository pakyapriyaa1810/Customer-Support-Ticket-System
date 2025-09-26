import React, { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./components/Home";
import TicketForm from "./components/TicketForm";
import TicketList from "./components/TicketList";
import "./index.css";

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch(currentPage) {
      case 'tickets': return <TicketList />;
      case 'create': return <TicketForm />;
      default: return <Home />;
    }
  };

  return (
    <div className="app-container">
      <nav style={{padding: '10px', background: '#f0f0f0'}}>
        <span style={{fontWeight: 'bold', fontSize: '18px'}}>Support Desk</span>
        <div style={{float: 'right'}}>
          <a href="#" onClick={() => setCurrentPage('home')} style={{margin: '0 10px'}}>Home</a>
          <a href="#" onClick={() => setCurrentPage('create')} style={{margin: '0 10px'}}>Create Ticket</a>
          <a href="#" onClick={() => setCurrentPage('tickets')} style={{margin: '0 10px'}}>Tickets</a>
        </div>
      </nav>
      <main className="main-content">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

export default App;
