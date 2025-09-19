package com.examly.springapp.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.Ticket;
import com.examly.springapp.repository.TicketRepository;

@Service
public class TicketService {
    @Autowired
    TicketRepository tr;

    public Ticket createticket(Ticket ticket) {
        return tr.save(ticket);
    }

}
