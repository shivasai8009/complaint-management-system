package com.example.complaintmanagement.controller;

import com.example.complaintmanagement.entity.Admin;
import com.example.complaintmanagement.entity.Customer;
import com.example.complaintmanagement.entity.Solver;
import com.example.complaintmanagement.repository.AdminRepository;
import com.example.complaintmanagement.repository.CustomerRepository;
import com.example.complaintmanagement.repository.SolverRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private SolverRepository solverRepository;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        String role = credentials.get("role");
        String usernameOrEmail = credentials.get("username"); // can be email for customer/solver
        String password = credentials.get("password");

        Map<String, Object> response = new HashMap<>();

        if ("admin".equalsIgnoreCase(role)) {
            Optional<Admin> admin = adminRepository.findByUsernameAndPassword(usernameOrEmail, password);
            if (admin.isPresent()) {
                response.put("success", true);
                response.put("role", "admin");
                response.put("user", admin.get());
                return ResponseEntity.ok(response);
            }
        } else if ("customer".equalsIgnoreCase(role)) {
            Optional<Customer> customerOpt = customerRepository.findByEmailAndPassword(usernameOrEmail, password);
            if (customerOpt.isPresent()) {
                Customer customer = customerOpt.get();
                if ("on hold".equalsIgnoreCase(customer.getStatus())) {
                    response.put("success", false);
                    response.put("message", "Account pending admin approval.");
                    return ResponseEntity.status(403).body(response);
                } else if ("deactivated".equalsIgnoreCase(customer.getStatus())) {
                    response.put("success", false);
                    response.put("message", "Account has been deactivated.");
                    return ResponseEntity.status(403).body(response);
                }
                response.put("success", true);
                response.put("role", "customer");
                response.put("user", customer);
                return ResponseEntity.ok(response);
            }
        } else if ("solver".equalsIgnoreCase(role)) {
            Optional<Solver> solverOpt = solverRepository.findByEmailAndPassword(usernameOrEmail, password);
            if (solverOpt.isPresent()) {
                Solver solver = solverOpt.get();
                if ("on hold".equalsIgnoreCase(solver.getStatus())) {
                    response.put("success", false);
                    response.put("message", "Account pending admin approval.");
                    return ResponseEntity.status(403).body(response);
                } else if ("deactivated".equalsIgnoreCase(solver.getStatus())) {
                    response.put("success", false);
                    response.put("message", "Account has been deactivated.");
                    return ResponseEntity.status(403).body(response);
                }
                response.put("success", true);
                response.put("role", "solver");
                response.put("user", solver);
                return ResponseEntity.ok(response);
            }
        }

        response.put("success", false);
        response.put("message", "Invalid credentials or role.");
        return ResponseEntity.status(401).body(response);
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, String> payload) {
        String role = payload.get("role");
        Map<String, Object> response = new HashMap<>();

        try {
            if ("customer".equalsIgnoreCase(role)) {
                Customer customer = new Customer();
                customer.setFullname(payload.get("fullname"));
                customer.setEmail(payload.get("email"));
                customer.setPassword(payload.get("password"));
                customer.setMobile(payload.get("mobile"));
                customer.setAddress(payload.get("address"));
                customer.setCity(payload.get("city"));
                customer.setStatus("on hold");
                customerRepository.save(customer);
                
                response.put("success", true);
                response.put("message", "Customer registered successfully. Pending admin approval.");
                return ResponseEntity.ok(response);
            } 
            else if ("solver".equalsIgnoreCase(role)) {
                Solver solver = new Solver();
                solver.setFullname(payload.get("fullname"));
                solver.setEmail(payload.get("email"));
                solver.setPassword(payload.get("password"));
                solver.setMobile(payload.get("mobile"));
                solver.setAddress(payload.get("address"));
                solver.setCity(payload.get("city"));
                solver.setSpecification(payload.get("specification"));
                solver.setAbout(payload.get("about"));
                solver.setStatus("on hold");
                solverRepository.save(solver);
                
                response.put("success", true);
                response.put("message", "Solver registered successfully. Pending admin approval.");
                return ResponseEntity.ok(response);
            }
            else if ("admin".equalsIgnoreCase(role)) {
                Admin admin = new Admin();
                admin.setUsername(payload.get("username"));
                admin.setEmail(payload.get("email"));
                admin.setPassword(payload.get("password"));
                adminRepository.save(admin);
                
                response.put("success", true);
                response.put("message", "Admin registered successfully.");
                return ResponseEntity.ok(response);
            }

            response.put("success", false);
            response.put("message", "Invalid role specified.");
            return ResponseEntity.badRequest().body(response);

        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Registration failed. Email/Username might already exist.");
            return ResponseEntity.status(500).body(response);
        }
    }
}
