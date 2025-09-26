package com.examly.springapp.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.Ticket;
import com.examly.springapp.repository.TicketRepository;

@Service
public class TicketService {
    @Autowired
    TicketRepository ticketRepository;

    public Ticket createTicket(Ticket ticket) {
        if (ticket.getStatus() == null) {
            ticket.setStatus("OPEN");
        }
        return ticketRepository.save(ticket);
    }
    
    public List<Ticket> getAllTickets(){
        return ticketRepository.findAll();
    }
    
    public Ticket getTicketById(Long id) {
        Optional<Ticket> ticket = ticketRepository.findById(id);
        return ticket.orElse(null);
    }
    
    public void deleteTicket(Long id) {
        ticketRepository.deleteById(id);
    }
    
    public Ticket updateTicketStatus(Long id, String status) {
        Optional<Ticket> optionalTicket = ticketRepository.findById(id);
        if (optionalTicket.isPresent()) {
            Ticket ticket = optionalTicket.get();
            ticket.setStatus(status);
            return ticketRepository.save(ticket);
        }
        return null;
    }
    
    public Ticket addComment(Long id, String comment) {
        Optional<Ticket> optionalTicket = ticketRepository.findById(id);
        if (optionalTicket.isPresent()) {
            Ticket ticket = optionalTicket.get();
            ticket.getComments().add(comment);
            return ticketRepository.save(ticket);
        }
        return null;
    }
    
    public Page<Ticket> getTickets(String title, String status, Pageable pageable) {
        if (pageable == null) {
            throw new IllegalArgumentException("Pageable cannot be null");
        }
        
        // Handle null parameters
        title = title != null ? title.trim() : "";
        status = status != null ? status.trim() : "";
        
        if (!title.isEmpty() && !status.isEmpty()) {
            return ticketRepository.findByTitleContainingAndStatus(title, status, pageable);
        } else if (!title.isEmpty()) {
            return ticketRepository.findByTitleContaining(title, pageable);
        } else if (!status.isEmpty()) {
            return ticketRepository.findByStatus(status, pageable);
        } else {
            return ticketRepository.findAll(pageable);
        }
    }
}