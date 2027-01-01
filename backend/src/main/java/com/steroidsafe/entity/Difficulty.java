package com.steroidsafe.entity;

public enum Difficulty {
    BEGINNER,
    INTERMEDIATE,
    ADVANCED;

    public static Difficulty fromInput(String value) {
        if (value == null || value.isBlank()) {
            return BEGINNER;
        }
        return Difficulty.valueOf(value.trim().toUpperCase());
    }
}
