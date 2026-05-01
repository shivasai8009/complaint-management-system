package com.example.complaintmanagement.controller;

import com.example.complaintmanagement.entity.Solver;
import com.example.complaintmanagement.repository.SolverRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/solvers")
public class SolverController {

    @Autowired
    private SolverRepository solverRepository;

    @GetMapping
    public ResponseEntity<List<Solver>> getAllSolvers() {
        return ResponseEntity.ok(solverRepository.findAll());
    }
}
