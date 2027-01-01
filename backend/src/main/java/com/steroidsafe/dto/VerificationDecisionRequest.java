package com.steroidsafe.dto;

import jakarta.validation.constraints.Size;

public record VerificationDecisionRequest(
    @Size(max = 600, message = "Review note must not exceed 600 characters.")
    String reviewNote
) {}
