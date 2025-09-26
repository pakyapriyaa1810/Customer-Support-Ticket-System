package com.examly.springapp;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import com.examly.springapp.model.Ticket;
import com.examly.springapp.repository.TicketRepository;

@SpringBootApplication
public class SpringappApplication implements CommandLineRunner {
    
    @Autowired
    private TicketRepository ticketRepository;
    
    public static void main(String[] args) {
        SpringApplication.run(SpringappApplication.class, args);
    }
    
    @Override
    public void run(String... args) throws Exception {
        if (ticketRepository.count() == 0) {
            Ticket ticket1 = new Ticket();
            ticket1.setTitle("Login Issue");
            ticket1.setDescription("Cannot log into system");
            ticket1.setCategory("Access");
            ticket1.setStatus("OPEN");
            ticket1.getComments().add("Please fix this");
            ticketRepository.save(ticket1);
            
            Ticket ticket2 = new Ticket();
            ticket2.setTitle("Bug in UI");
            ticket2.setDescription("Form validation is broken");
            ticket2.setCategory("Bug");
            ticket2.setStatus("IN_PROGRESS");
            ticketRepository.save(ticket2);
        }
    }
}
