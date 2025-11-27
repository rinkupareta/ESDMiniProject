package com.example.studenterp.service;

import com.example.studenterp.model.Program;
import com.example.studenterp.repository.ProgramRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProgramService {

    private final ProgramRepository programRepository;

    public ProgramService(ProgramRepository programRepository) {
        this.programRepository = programRepository;
    }

    // ⭐ Return all programs (React uses this to load dropdown)
    public List<Program> getAllPrograms() {
        return programRepository.findAll();
    }

    // ⭐ Return single program by ID (needed while saving a student)
    public Program getProgramById(Long id) {
        return programRepository.findById(id).orElse(null);
    }
}
