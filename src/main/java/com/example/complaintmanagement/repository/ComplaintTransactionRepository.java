package com.example.complaintmanagement.repository;

import com.example.complaintmanagement.entity.ComplaintTransaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ComplaintTransactionRepository extends JpaRepository<ComplaintTransaction, Long> {
    List<ComplaintTransaction> findByComplaintId(Long complaintId);
    List<ComplaintTransaction> findBySolverId(Long solverId);
    ComplaintTransaction findTopByComplaintIdOrderByTransactionDateDesc(Long complaintId);
}
