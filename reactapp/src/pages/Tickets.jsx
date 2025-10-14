import React, { useState } from "react";
import TicketList from "../components/TicketList";
import Pagination from "../components/Pagination";

export default function Tickets({ tickets, onStatusChange, onDelete, userRole }) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [sortBy, setSortBy] = useState("id");
  const [sortOrder, setSortOrder] = useState("desc");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const filteredAndSortedTickets = tickets
    .filter(ticket => {
      const matchesQuery = ticket.title.toLowerCase().includes(query.toLowerCase()) || 
                           String(ticket.id).includes(query);
      const matchesStatus = statusFilter === "" || ticket.status === statusFilter;
      return matchesQuery && matchesStatus;
    })
    .sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];
      
      if (sortBy === "id") {
        aValue = Number(aValue);
        bValue = Number(bValue);
      } else if (typeof aValue === "string") {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }
      
      if (aValue < bValue) return sortOrder === "asc" ? -1 : 1;
      if (aValue > bValue) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

  const totalPages = Math.ceil(filteredAndSortedTickets.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedTickets = filteredAndSortedTickets.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  React.useEffect(() => {
    setCurrentPage(1);
  }, [query, statusFilter, sortBy, sortOrder]);

  return (
    <div>
      <h1 className="page-header">Ticket Management</h1>

      {/* Filter and Search Bar */}
      <div className="panel-card" style={{marginBottom: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <div style={{flex: 1}}>
            <h4 style={{margin: '0 0 5px'}}>Active Filters</h4>
            <span style={{color: 'var(--violet-600)', fontSize: '0.9rem'}}>{filteredAndSortedTickets.length} tickets found</span>
        </div>
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          <select 
            className="form-select" 
            value={`${sortBy}-${sortOrder}`} 
            onChange={(e) => {
              const [field, order] = e.target.value.split('-');
              setSortBy(field);
              setSortOrder(order);
            }} 
            style={{ width: '180px' }}
          >
            <option value="id-desc">ID (Newest)</option>
            <option value="id-asc">ID (Oldest)</option>
            <option value="title-asc">Title (A-Z)</option>
            <option value="title-desc">Title (Z-A)</option>
            <option value="status-asc">Status (A-Z)</option>
            <option value="status-desc">Status (Z-A)</option>
            <option value="category-asc">Category (A-Z)</option>
            <option value="category-desc">Category (Z-A)</option>
          </select>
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
        userRole={userRole}
      />
      
      <Pagination 
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
        totalItems={filteredAndSortedTickets.length}
        itemsPerPage={itemsPerPage}
      />
    </div>
  );
}
