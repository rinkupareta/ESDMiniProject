package com.example.studenterp.model;

import jakarta.persistence.*;

@Entity
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String rollNumber;
    private String name;
    private String email;

    @ManyToOne
    private Program program;

    private String photoPath;

    public Student() {}

    public Long getId() { return id; }
    public String getRollNumber() { return rollNumber; }
    public String getName() { return name; }
    public String getEmail() { return email; }
    public Program getProgram() { return program; }
    public String getPhotoPath() { return photoPath; }

    public void setId(Long id) { this.id = id; }
    public void setRollNumber(String rollNumber) { this.rollNumber = rollNumber; }
    public void setName(String name) { this.name = name; }
    public void setEmail(String email) { this.email = email; }
    public void setProgram(Program program) { this.program = program; }
    public void setPhotoPath(String photoPath) { this.photoPath = photoPath; }
}
