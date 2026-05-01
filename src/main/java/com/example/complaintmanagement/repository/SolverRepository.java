package com.example.complaintmanagement.repository;

import com.example.complaintmanagement.entity.Solver;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface SolverRepository extends JpaRepository<Solver, Long> {
    Optional<Solver> findByEmailAndPassword(String email, String password);
}
