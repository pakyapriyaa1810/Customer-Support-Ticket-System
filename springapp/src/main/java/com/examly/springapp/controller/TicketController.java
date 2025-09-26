package com.examly.springapp.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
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
    @PutMapping("/api/tickets/{id}/status")
    public Ticket updateTicketStatus(@PathVariable Long id, @RequestBody String status){
        return ticketService.updateTicketStatus(id, status.replace("\"", ""));
    }

    @PostMapping("/api/tickets/{id}/comment")
    public Ticket addComment(@PathVariable Long id, @RequestBody String comment) {
        return ticketService.addComment(id, comment.replace("\"", ""));
    }

    @DeleteMapping("/api/tickets/{id}")
    public void deleteTicket(@PathVariable Long id){
        ticketService.deleteTicket(id);
    }
    @GetMapping("/api/paginated")
    public ResponseEntity<Page<Ticket>> getTicketsPaginated(
            @RequestParam(defaultValue = "") String title,
            @RequestParam(defaultValue = "") String status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "asc") String sortDir) {
        
        try {
            // Validate sortBy parameter
            if (!isValidSortField(sortBy)) {
                sortBy = "id";
            }
            
            Sort sort = sortDir.equalsIgnoreCase("asc")
                    ? Sort.by(sortBy).ascending()
                    : Sort.by(sortBy).descending();
            
            Pageable pageable = PageRequest.of(page, size, sort);
            
            Page<Ticket> result = ticketService.getTickets(title, status, pageable);
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
    
    private boolean isValidSortField(String field) {
        return field != null && (field.equals("id") || field.equals("title") || 
               field.equals("status") || field.equals("category") || field.equals("description"));
    }


}
