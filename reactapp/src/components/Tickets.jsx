import React from "react";
import TicketList from "./TicketList";
import TicketForm from "./TicketForm";

function Tickets() {
  return (
    <section className="page tickets-page">
      <h1>Support Tickets</h1>
      <div className="tickets-container">
        <TicketForm />
        <TicketList />
      </div>
    </section>
  );
}

export default Tickets;
