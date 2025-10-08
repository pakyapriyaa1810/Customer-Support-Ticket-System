import React, { useState } from "react";
import TicketList from "../components/TicketList";
import Pagination from "../components/Pagination";

export default function Tickets({ tickets, onUpdateStatus, onDeleteTicket, loading }) {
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
            <option value="OPEN">Open</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="RESOLVED">Resolved</option>
            <option value="CLOSED">Closed</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="panel-card" style={{textAlign: 'center', padding: '50px'}}>
          Loading tickets...
        </div>
      ) : (
        <TicketList tickets={paginatedTickets} onUpdateStatus={onUpdateStatus} onDeleteTicket={onDeleteTicket} />
      )}
      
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