package com.examly.springapp.model;

import javax.persistence.*;

@Entity
public class Department {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @ManyToOne
@JoinColumn(name = "manager_id", nullable = true)
private UserEntity manager;

    // @JoinColumn(name = "manager_id")
    // private UserEntity manager; 

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public UserEntity getManager() { return manager; }
    public void setManager(UserEntity manager) { this.manager = manager; }
}
