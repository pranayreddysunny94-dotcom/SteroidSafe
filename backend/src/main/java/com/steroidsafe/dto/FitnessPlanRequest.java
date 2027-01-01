package com.steroidsafe.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.util.List;

public record FitnessPlanRequest(
    @NotBlank(message = "Plan name is required.")
    @Size(min = 2, max = 120, message = "Plan name must be between 2 and 120 characters.")
    String planName,

    @Valid
    List<FitnessActivityRequest> activities
) {}
