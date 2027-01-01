package com.steroidsafe.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record FitnessActivityRequest(
    @NotBlank(message = "Activity day is required.")
    @Size(max = 20, message = "Activity day is too long.")
    String activityDay,

    @NotBlank(message = "Activity name is required.")
    @Size(max = 120, message = "Activity name must not exceed 120 characters.")
    String activityName,

    @NotBlank(message = "Activity category is required.")
    @Size(max = 60, message = "Category is too long.")
    String category,

    @NotNull(message = "Duration is required.")
    @Min(value = 5, message = "Duration must be at least 5 minutes.")
    @Max(value = 300, message = "Duration must not exceed 300 minutes.")
    Integer durationMinutes
) {}
