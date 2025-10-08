package com.examly.springapp.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.examly.springapp.model.Ticket;
import com.examly.springapp.service.TicketService;

@RestController
public class TicketController {
    @Autowired
    TicketService ticketService;

    @PostMapping("/api/tickets")
    public Ticket createTicket(@RequestBody Ticket ticket){
        return ticketService.createTicket(ticket);
    }

    @GetMapping("/api/tickets")
    public List<Ticket> getAllTickets(){
        return ticketService.getAllTickets();
    }
    
    @GetMapping("/api/tickets/{id}")
    public Ticket getTicketById(@PathVariable Long id){
        return ticketService.getTicketById(id);
    }
    
    @DeleteMapping("/api/tickets/{id}")
    public void deleteTicket(@PathVariable Long id){
        ticketService.deleteTicket(id);
    }

    @PutMapping("/api/tickets/{id}")
    public Ticket updateTicket(@PathVariable Long id, @RequestBody Ticket ticket){
        return ticketService.updateTicket(id, ticket);
    }
    
    @PutMapping("/api/tickets/{id}/status")
    public Ticket updateTicketStatus(@PathVariable Long id, @RequestBody String status){
        return ticketService.updateTicketStatus(id, status.replace("\"", ""));
    }

    @PostMapping("/api/tickets/{id}/comment")
    public Ticket addComment(@PathVariable Long id, @RequestBody String comment) {
        return ticketService.addComment(id, comment.replace("\"", ""));
    }
}
