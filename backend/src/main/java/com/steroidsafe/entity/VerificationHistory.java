package com.steroidsafe.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(
    name = "verification_history",
    indexes = {
        @Index(name = "idx_vh_user_id", columnList = "user_id"),
        @Index(name = "idx_vh_reviewed_at", columnList = "reviewed_at")
    }
)
public class VerificationHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false, foreignKey = @ForeignKey(name = "fk_vh_user"))
    private User user;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "admin_id", nullable = false, foreignKey = @ForeignKey(name = "fk_vh_admin"))
    private User admin;

    @Enumerated(EnumType.STRING)
    @Column(name = "previous_status", nullable = false, length = 20)
    private VerificationStatus previousStatus;

    @Enumerated(EnumType.STRING)
    @Column(name = "new_status", nullable = false, length = 20)
    private VerificationStatus newStatus;

    @Column(name = "review_note", length = 600)
    private String reviewNote;

    @Column(name = "reviewed_at", nullable = false, updatable = false)
    private Instant reviewedAt;

    @PrePersist
    protected void onCreate() {
        this.reviewedAt = Instant.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public User getAdmin() { return admin; }
    public void setAdmin(User admin) { this.admin = admin; }

    public VerificationStatus getPreviousStatus() { return previousStatus; }
    public void setPreviousStatus(VerificationStatus previousStatus) { this.previousStatus = previousStatus; }

    public VerificationStatus getNewStatus() { return newStatus; }
    public void setNewStatus(VerificationStatus newStatus) { this.newStatus = newStatus; }

    public String getReviewNote() { return reviewNote; }
    public void setReviewNote(String reviewNote) { this.reviewNote = reviewNote; }

    public Instant getReviewedAt() { return reviewedAt; }
    public void setReviewedAt(Instant reviewedAt) { this.reviewedAt = reviewedAt; }
}
