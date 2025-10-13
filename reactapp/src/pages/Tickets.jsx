import React, { useState } from "react";
import TicketList from "../components/TicketList";
import Pagination from "../components/Pagination";

export default function Tickets({ tickets, onStatusChange, onDelete }) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const filteredTickets = tickets.filter(ticket => {
    const matchesQuery = ticket.title.toLowerCase().includes(query.toLowerCase()) || 
                         String(ticket.id).includes(query);
    const matchesStatus = statusFilter === "" || ticket.status === statusFilter;
    return matchesQuery && matchesStatus;
  });

  const totalPages = Math.ceil(filteredTickets.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedTickets = filteredTickets.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  React.useEffect(() => {
    setCurrentPage(1);
  }, [query, statusFilter]);

  return (
    <div>
      <h1 className="page-header">Ticket Management</h1>

      {/* Filter and Search Bar */}
      <div className="panel-card" style={{marginBottom: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <div style={{flex: 1}}>
            <h4 style={{margin: '0 0 5px'}}>Active Filters</h4>
            <span style={{color: 'var(--violet-600)', fontSize: '0.9rem'}}>{filteredTickets.length} tickets found</span>
        </div>
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          <input 
            className="form-input" 
            placeholder="Search titles or IDs..." 
            value={query} 
            onChange={(e) => setQuery(e.target.value)} 
            style={{ width: '300px' }} 
          />
             <select 
            className="form-select" 
            value={statusFilter} 
            onChange={(e) => setStatusFilter(e.target.value)} 
            style={{ width: '180px' }}
          >
            <option value="">All Statuses</option>
            <option value="Open">Open</option>
            <option value="In-Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
            <option value="Closed">Closed</option>
          </select>
        </div>
      </div>

      <TicketList 
        tickets={paginatedTickets} 
        onStatusChange={onStatusChange}
        onDelete={onDelete}
      />
      
      <Pagination 
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
        totalItems={filteredTickets.length}
        itemsPerPage={itemsPerPage}
      />
    </div>
  );
}
