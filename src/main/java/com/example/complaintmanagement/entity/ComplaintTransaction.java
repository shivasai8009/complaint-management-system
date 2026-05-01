package com.example.complaintmanagement.entity;

import jakarta.persistence.*;
import java.util.Date;

@Entity
@Table(name = "complainttransaction")
public class ComplaintTransaction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "solverid")
    private Long solverId;

    @Column(name = "complaint_id")
    private Long complaintId;

    @Temporal(TemporalType.TIMESTAMP)
    @Column(name = "transaction_date", columnDefinition = "DATETIME DEFAULT CURRENT_TIMESTAMP")
    private Date transactionDate = new Date();

    @Column(length = 250)
    private String comments;

    @Column(length = 500, columnDefinition = "VARCHAR(500) DEFAULT 'in progress'")
    private String status = "in progress";

    // Getters and Setters

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getSolverId() {
        return solverId;
    }

    public void setSolverId(Long solverId) {
        this.solverId = solverId;
    }

    public Long getComplaintId() {
        return complaintId;
    }

    public void setComplaintId(Long complaintId) {
        this.complaintId = complaintId;
    }

    public Date getTransactionDate() {
        return transactionDate;
    }

    public void setTransactionDate(Date transactionDate) {
        this.transactionDate = transactionDate;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
