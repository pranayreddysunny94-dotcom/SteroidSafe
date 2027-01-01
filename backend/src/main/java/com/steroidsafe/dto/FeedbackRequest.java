package com.steroidsafe.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record FeedbackRequest(
    @NotNull(message = "Rating is required.")
    @Min(value = 1, message = "Rating must be between 1 and 5.")
    @Max(value = 5, message = "Rating must be between 1 and 5.")
    Integer rating,

    @NotBlank(message = "Category is required.")
    @Size(max = 80, message = "Category is too long.")
    String category,

    @NotBlank(message = "Feedback message is required.")
    @Size(min = 10, max = 1000, message = "Feedback message must be between 10 and 1000 characters.")
    String message
) {}
