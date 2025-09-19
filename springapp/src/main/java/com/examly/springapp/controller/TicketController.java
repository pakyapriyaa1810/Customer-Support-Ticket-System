package com.examly.springapp.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.model.Ticket;
import com.examly.springapp.service.TicketService;


@RestController
public class TicketController {
    @Autowired
    TicketService ts;

    @PostMapping("/api/tickets")
    public Ticket createTicket(@RequestBody Ticket ticket){
    return ts.createticket(ticket);
    }
}
