package com.example.studenterp.controller;

import com.example.studenterp.model.Program;
import com.example.studenterp.model.Student;
import com.example.studenterp.service.ProgramService;
import com.example.studenterp.service.StudentService;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class StudentRestController {

    private final StudentService studentService;
    private final ProgramService programService;

    public StudentRestController(StudentService studentService,
                                 ProgramService programService) {
        this.studentService = studentService;
        this.programService = programService;
    }

    // ⭐ Get list of programs
    @GetMapping("/programs")
    public List<Program> getAllPrograms() {
        return programService.getAllPrograms();
    }

    // ⭐ Save student
    @PostMapping("/save")
    public String saveStudent(
            @RequestParam String name,
            @RequestParam String email,
            @RequestParam Long programId,
            @RequestParam("photo") MultipartFile photo
    ) throws IOException {

        Program program = programService.getProgramById(programId);

        Student student = new Student();
        student.setName(name);
        student.setEmail(email);
        student.setProgram(program);

        studentService.saveStudent(student, photo);

        return "Student saved successfully";
    }

    // ⭐ Get all students
    @GetMapping
    public List<Student> getAllStudents() {
        return studentService.getAllStudents();
    }
}
