package com.steroidsafe.dto;

import com.steroidsafe.entity.FitnessActivity;

public record FitnessActivityResponse(
    Long id,
    String activityDay,
    String activityName,
    String category,
    Integer durationMinutes
) {
    public static FitnessActivityResponse from(FitnessActivity a) {
        return new FitnessActivityResponse(
            a.getId(),
            a.getActivityDay(),
            a.getActivityName(),
            a.getCategory(),
            a.getDurationMinutes()
        );
    }
}
