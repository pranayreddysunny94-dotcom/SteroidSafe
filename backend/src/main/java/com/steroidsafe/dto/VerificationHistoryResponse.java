package com.steroidsafe.dto;

import com.steroidsafe.entity.VerificationHistory;
import java.time.Instant;

public record VerificationHistoryResponse(
    Long id,
    Long userId,
    String userName,
    String userEmail,
    Long adminId,
    String adminName,
    String adminEmail,
    String previousStatus,
    String newStatus,
    String reviewNote,
    Instant reviewedAt
) {
    public static VerificationHistoryResponse from(VerificationHistory vh) {
        return new VerificationHistoryResponse(
            vh.getId(),
            vh.getUser().getId(),
            vh.getUser().getFullName(),
            vh.getUser().getEmail(),
            vh.getAdmin().getId(),
            vh.getAdmin().getFullName(),
            vh.getAdmin().getEmail(),
            vh.getPreviousStatus().name(),
            vh.getNewStatus().name(),
            vh.getReviewNote(),
            vh.getReviewedAt()
        );
    }
}
