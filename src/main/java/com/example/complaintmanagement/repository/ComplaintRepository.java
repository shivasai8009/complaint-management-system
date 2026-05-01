package com.example.complaintmanagement.repository;

import com.example.complaintmanagement.entity.Complaint;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ComplaintRepository extends JpaRepository<Complaint, Long> {
    List<Complaint> findByEmail(String email);
    List<Complaint> findByStatus(String status);
}
