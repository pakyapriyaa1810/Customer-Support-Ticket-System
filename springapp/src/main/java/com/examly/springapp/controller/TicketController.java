package com.examly.springapp.controller;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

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

    @PutMapping("/api/tickets/{id}/status")
    public Ticket updateTicketStatus(@PathVariable Long id, @RequestBody String status){
        return ticketService.updateTicketStatus(id, status.replace("\"", ""));
    }

    @PostMapping("/api/tickets/{id}/comment")
    public Ticket addComment(@PathVariable Long id, @RequestBody String comment) {
        return ticketService.addComment(id, comment.replace("\"", ""));
    }
    
    @GetMapping("/api/tickets/analytics")
    public Map<String, Object> getAnalytics() {
        List<Ticket> tickets = ticketService.getAllTickets();
        Map<String, Object> analytics = new HashMap<>();
        
        // Ticket Volume - Real data
        analytics.put("ticketVolume", tickets.size());
        
        // Average Resolution Time - Random data
        analytics.put("avgResolutionTime", Math.round((Math.random() * 8 + 2) * 10.0) / 10.0);
        
        // SLA Met Rate - Random data
        analytics.put("slaMetRate", Math.round((Math.random() * 10 + 90) * 10.0) / 10.0);
        
        // Escalations YTD - Random data
        analytics.put("escalationsYTD", (int)(Math.random() * 20 + 5));
        
        return analytics;
    }
}
