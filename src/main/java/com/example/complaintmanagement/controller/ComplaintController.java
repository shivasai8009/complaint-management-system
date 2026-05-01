package com.example.complaintmanagement.controller;

import com.example.complaintmanagement.entity.Complaint;
import com.example.complaintmanagement.entity.ComplaintTransaction;
import com.example.complaintmanagement.repository.ComplaintRepository;
import com.example.complaintmanagement.repository.ComplaintTransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/complaints")
public class ComplaintController {

    @Autowired
    private ComplaintRepository complaintRepository;

    @Autowired
    private ComplaintTransactionRepository transactionRepository;

    @GetMapping
    public ResponseEntity<List<Complaint>> getAllComplaints() {
        return ResponseEntity.ok(complaintRepository.findAll());
    }

    @GetMapping("/customer/{email}")
    public ResponseEntity<List<Complaint>> getCustomerComplaints(@PathVariable String email) {
        return ResponseEntity.ok(complaintRepository.findByEmail(email));
    }

    @PostMapping
    public ResponseEntity<Complaint> createComplaint(@RequestBody Complaint complaint) {
        complaint.setStatus("new");
        complaint.setDate(new Date());
        return ResponseEntity.ok(complaintRepository.save(complaint));
    }

    @GetMapping("/solver/{solverId}")
    public ResponseEntity<List<Complaint>> getSolverComplaints(@PathVariable Long solverId) {
        List<ComplaintTransaction> transactions = transactionRepository.findBySolverId(solverId);
        List<Long> complaintIds = transactions.stream()
                .map(ComplaintTransaction::getComplaintId)
                .distinct()
                .collect(Collectors.toList());
        
        List<Complaint> complaints = complaintRepository.findAllById(complaintIds);
        return ResponseEntity.ok(complaints);
    }

    @PostMapping("/{id}/assign")
    public ResponseEntity<?> assignSolver(@PathVariable Long id, @RequestBody Map<String, Long> payload) {
        Long solverId = payload.get("solverId");
        
        Optional<Complaint> optionalComplaint = complaintRepository.findById(id);
        if (optionalComplaint.isEmpty()) return ResponseEntity.notFound().build();

        Complaint complaint = optionalComplaint.get();
        complaint.setStatus("in progress");
        complaintRepository.save(complaint);

        ComplaintTransaction transaction = new ComplaintTransaction();
        transaction.setComplaintId(id);
        transaction.setSolverId(solverId);
        transaction.setStatus("in progress");
        transaction.setComments("Assigned to solver");
        transaction.setTransactionDate(new Date());
        transactionRepository.save(transaction);

        return ResponseEntity.ok().body("{\"success\": true}");
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> payload) {
        String status = payload.get("status");
        String comments = payload.get("comments");
        String solverIdStr = payload.get("solverId");
        Long solverId = solverIdStr != null ? Long.parseLong(solverIdStr) : null;

        Optional<Complaint> optionalComplaint = complaintRepository.findById(id);
        if (optionalComplaint.isEmpty()) return ResponseEntity.notFound().build();

        Complaint complaint = optionalComplaint.get();
        complaint.setStatus(status);
        if ("resolved".equalsIgnoreCase(status) || "completed".equalsIgnoreCase(status)) {
            complaint.setFinaldate(new Date());
        }
        complaintRepository.save(complaint);

        ComplaintTransaction transaction = new ComplaintTransaction();
        transaction.setComplaintId(id);
        transaction.setSolverId(solverId);
        transaction.setStatus(status);
        transaction.setComments(comments);
        transaction.setTransactionDate(new Date());
        transactionRepository.save(transaction);

        return ResponseEntity.ok().body("{\"success\": true}");
    }

    @GetMapping("/stats")
    public ResponseEntity<?> getStats() {
        List<Complaint> all = complaintRepository.findAll();
        java.util.Map<String, Object> stats = new java.util.HashMap<>();
        
        // Count by Category
        java.util.Map<String, Long> byCategory = all.stream()
                .collect(java.util.stream.Collectors.groupingBy(Complaint::getCategory, java.util.stream.Collectors.counting()));
        stats.put("byCategory", byCategory);
        
        // Count by Priority
        java.util.Map<String, Long> byPriority = all.stream()
                .filter(c -> c.getPriority() != null)
                .collect(java.util.stream.Collectors.groupingBy(Complaint::getPriority, java.util.stream.Collectors.counting()));
        stats.put("byPriority", byPriority);

        // Count by Status
        java.util.Map<String, Long> byStatus = all.stream()
                .collect(java.util.stream.Collectors.groupingBy(c -> c.getStatus().toLowerCase(), java.util.stream.Collectors.counting()));
        stats.put("byStatus", byStatus);

        return ResponseEntity.ok(stats);
    }

    @GetMapping("/{id}/transactions")
    public ResponseEntity<List<ComplaintTransaction>> getTransactions(@PathVariable Long id) {
        return ResponseEntity.ok(transactionRepository.findByComplaintId(id));
    }
}
