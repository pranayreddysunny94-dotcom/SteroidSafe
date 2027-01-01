package com.steroidsafe.dto;

import java.time.Instant;

public record VerificationStatusResponse(
    Long userId,
    String verificationStatus,
    String latestReviewNote,
    Instant lastReviewedAt
) {}
