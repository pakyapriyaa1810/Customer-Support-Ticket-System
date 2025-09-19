package com.examly.springapp.model;

import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.Id;

import lombok.Data;

@Entity
@Data
public class Ticket {
    @Id
    @GeneratedValue

    private Long id;
    private String title;
    private String category;
    private String description;
    private String status;
    private String comments;
    
}