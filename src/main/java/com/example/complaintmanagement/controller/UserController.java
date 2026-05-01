package com.example.complaintmanagement.controller;

import com.example.complaintmanagement.entity.Customer;
import com.example.complaintmanagement.entity.Solver;
import com.example.complaintmanagement.repository.CustomerRepository;
import com.example.complaintmanagement.repository.SolverRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/users")
public class UserController {

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private SolverRepository solverRepository;

    // --- ADMIN ENDPOINTS ---

    @GetMapping("/customers")
    public ResponseEntity<List<Customer>> getAllCustomers() {
        return ResponseEntity.ok(customerRepository.findAll());
    }

    @GetMapping("/solvers")
    public ResponseEntity<List<Solver>> getAllSolvers() {
        return ResponseEntity.ok(solverRepository.findAll());
    }

    @PutMapping("/customers/{id}/status")
    public ResponseEntity<?> updateCustomerStatus(@PathVariable Long id, @RequestBody Map<String, String> payload) {
        String status = payload.get("status");
        Optional<Customer> customerOpt = customerRepository.findById(id);
        if (customerOpt.isPresent()) {
            Customer customer = customerOpt.get();
            customer.setStatus(status);
            customerRepository.save(customer);
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Customer status updated.");
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.notFound().build();
    }

    @PutMapping("/solvers/{id}/status")
    public ResponseEntity<?> updateSolverStatus(@PathVariable Long id, @RequestBody Map<String, String> payload) {
        String status = payload.get("status");
        Optional<Solver> solverOpt = solverRepository.findById(id);
        if (solverOpt.isPresent()) {
            Solver solver = solverOpt.get();
            solver.setStatus(status);
            solverRepository.save(solver);
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Solver status updated.");
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.notFound().build();
    }

    // --- PROFILE ENDPOINTS ---

    @PutMapping("/customers/{id}")
    public ResponseEntity<?> updateCustomerProfile(@PathVariable Long id, @RequestBody Customer updatedData) {
        Optional<Customer> customerOpt = customerRepository.findById(id);
        if (customerOpt.isPresent()) {
            Customer customer = customerOpt.get();
            customer.setFullname(updatedData.getFullname());
            customer.setMobile(updatedData.getMobile());
            customer.setCity(updatedData.getCity());
            customer.setAddress(updatedData.getAddress());
            // Optionally update password if provided
            if (updatedData.getPassword() != null && !updatedData.getPassword().isEmpty()) {
                customer.setPassword(updatedData.getPassword());
            }
            customerRepository.save(customer);
            return ResponseEntity.ok(customer);
        }
        return ResponseEntity.notFound().build();
    }

    @PutMapping("/solvers/{id}")
    public ResponseEntity<?> updateSolverProfile(@PathVariable Long id, @RequestBody Solver updatedData) {
        Optional<Solver> solverOpt = solverRepository.findById(id);
        if (solverOpt.isPresent()) {
            Solver solver = solverOpt.get();
            solver.setFullname(updatedData.getFullname());
            solver.setMobile(updatedData.getMobile());
            solver.setCity(updatedData.getCity());
            solver.setAddress(updatedData.getAddress());
            solver.setSpecification(updatedData.getSpecification());
            solver.setAbout(updatedData.getAbout());
            // Optionally update password if provided
            if (updatedData.getPassword() != null && !updatedData.getPassword().isEmpty()) {
                solver.setPassword(updatedData.getPassword());
            }
            solverRepository.save(solver);
            return ResponseEntity.ok(solver);
        }
        return ResponseEntity.notFound().build();
    }
}
