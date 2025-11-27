package com.example.studenterp.model;

import jakarta.persistence.*;

@Entity
public class Program {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;      // Example: IM.Tech CSE
    private String prefix;    // Example: IMT

    public Program() {}

    public Program(String name, String prefix) {
        this.name = name;
        this.prefix = prefix;
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public String getPrefix() { return prefix; }

    public void setId(Long id) { this.id = id; }
    public void setName(String name) { this.name = name; }
    public void setPrefix(String prefix) { this.prefix = prefix; }
}
