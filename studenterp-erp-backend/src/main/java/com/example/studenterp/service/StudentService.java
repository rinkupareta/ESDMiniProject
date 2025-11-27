package com.example.studenterp.service;

import com.example.studenterp.model.Program;
import com.example.studenterp.model.Student;
import com.example.studenterp.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.env.Environment;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.time.Year;
import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    // Roll number generator
    public String generateRollNumber(Program program, Long studentId) {
        String prefix = program.getPrefix();
        int year = Year.now().getValue();
        return prefix + year + String.format("%03d", studentId);
    }

    // Save photo file to local folder
    public String savePhoto(MultipartFile file) throws IOException {

        // Absolute upload path
        String uploadDir = "C:/Users/paret/uploads/";

        File dir = new File(uploadDir);
        if (!dir.exists()) {
            dir.mkdirs();
        }

        // Create unique filename
        String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();

        // Destination file
        File dest = new File(uploadDir + fileName);

        // Save file
        file.transferTo(dest);

        return fileName;   // Return only filename, not full path
    }

    // Save student
    public Student saveStudent(Student student, MultipartFile file) throws IOException {

        // Step 1 — Save student first to get ID
        Student saved = studentRepository.save(student);

        // Step 2 — Generate roll number
        String roll = generateRollNumber(student.getProgram(), saved.getId());
        saved.setRollNumber(roll);

        // Step 3 — Save photo file if provided
        if (!file.isEmpty()) {
            String photoName = savePhoto(file);
            saved.setPhotoPath(photoName);
        }

        // Step 4 — Save again

        return studentRepository.save(saved);
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }
}
