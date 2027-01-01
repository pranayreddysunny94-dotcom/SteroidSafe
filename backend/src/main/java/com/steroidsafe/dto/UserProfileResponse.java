package com.steroidsafe.dto;

import com.steroidsafe.entity.User;
import java.time.Instant;

public record UserProfileResponse(
    Long id,
    String fullName,
    String email,
    String ageGroup,
    String occupation,
    String city,
    String role,
    String verificationStatus,
    Instant createdAt,
    Instant updatedAt
) {
    public static UserProfileResponse from(User user) {
        return new UserProfileResponse(
            user.getId(),
            user.getFullName(),
            user.getEmail(),
            user.getAgeGroup(),
            user.getOccupation(),
            user.getCity(),
            user.getRole().name(),
            user.getVerificationStatus().name(),
            user.getCreatedAt(),
            user.getUpdatedAt()
        );
    }
}
