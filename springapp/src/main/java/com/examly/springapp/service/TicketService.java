package com.examly.springapp.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.Ticket;
import com.examly.springapp.repository.TicketRepository;

@Service
public class TicketService {
    @Autowired
    TicketRepository ticketRepository;

    public Ticket createTicket(Ticket ticket) {
        if (ticket.getStatus() == null) {
            ticket.setStatus("Open");
        }
        if (ticket.getAgent() == null) {
            ticket.setAgent("Unassigned");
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
    
    public Ticket updateTicket(Long id, Ticket updatedTicket) {
        Optional<Ticket> optionalTicket = ticketRepository.findById(id);
        if (optionalTicket.isPresent()) {
            Ticket ticket = optionalTicket.get();
            ticket.setTitle(updatedTicket.getTitle());
            ticket.setCategory(updatedTicket.getCategory());
            ticket.setDescription(updatedTicket.getDescription());
            ticket.setPriority(updatedTicket.getPriority());
            ticket.setStatus(updatedTicket.getStatus());
            ticket.setAgent(updatedTicket.getAgent());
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
}