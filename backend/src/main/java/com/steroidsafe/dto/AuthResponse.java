package com.steroidsafe.dto;

public record AuthResponse(
    String message,
    UserProfileResponse user
) {}
