package com.steroidsafe.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record UpdateProfileRequest(
    @NotBlank(message = "Full name is required.")
    @Size(min = 2, max = 100, message = "Full name must be between 2 and 100 characters.")
    String fullName,

    @NotBlank(message = "Age group is required.")
    @Size(max = 40, message = "Age group is too long.")
    String ageGroup,

    @NotBlank(message = "Occupation is required.")
    @Size(max = 60, message = "Occupation is too long.")
    String occupation,

    @NotBlank(message = "City is required.")
    @Size(max = 80, message = "City is too long.")
    String city
) {}
