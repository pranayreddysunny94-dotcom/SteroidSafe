package com.steroidsafe.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record RegisterRequest(
    @NotBlank(message = "Full name is required.")
    @Size(min = 2, max = 100, message = "Full name must be between 2 and 100 characters.")
    String fullName,

    @NotBlank(message = "Email address is required.")
    @Email(message = "Please enter a valid email address.")
    @Size(max = 160, message = "Email must not exceed 160 characters.")
    String email,

    @NotBlank(message = "Password is required.")
    @Size(min = 8, max = 100, message = "Password must be at least 8 characters long.")
    @Pattern(regexp = "^(?=.*[A-Za-z])(?=.*\\d).+$", message = "Password must include at least one letter and one number.")
    String password,

    @NotBlank(message = "Please confirm your password.")
    String confirmPassword,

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
