package com.steroidsafe.dto;

import com.steroidsafe.entity.Feedback;
import java.time.Instant;

public record FeedbackResponse(
    Long id,
    Long userId,
    String userName,
    String userEmail,
    Integer rating,
    String category,
    String message,
    Instant createdAt
) {
    public static FeedbackResponse from(Feedback f) {
        return new FeedbackResponse(
            f.getId(),
            f.getUser() != null ? f.getUser().getId() : null,
            f.getUser() != null ? f.getUser().getFullName() : "Anonymous",
            f.getUser() != null ? f.getUser().getEmail() : null,
            f.getRating(),
            f.getCategory(),
            f.getMessage(),
            f.getCreatedAt()
        );
    }
}
