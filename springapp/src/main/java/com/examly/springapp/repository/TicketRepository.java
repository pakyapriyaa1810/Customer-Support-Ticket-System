package com.examly.springapp.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import com.examly.springapp.model.Ticket;

public interface TicketRepository extends JpaRepository <Ticket, Long>{
    Page<Ticket> findByTitleContainingAndStatus(String title, String status, Pageable pageable);
    Page<Ticket> findByTitleContaining(String title, Pageable pageable);
    Page<Ticket> findByStatus(String status, Pageable pageable);
}
