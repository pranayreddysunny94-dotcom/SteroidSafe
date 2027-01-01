package com.steroidsafe.dto;

import com.steroidsafe.entity.FitnessPlan;
import java.time.Instant;
import java.util.List;

public record FitnessPlanResponse(
    Long id,
    String planName,
    List<FitnessActivityResponse> activities,
    Instant createdAt,
    Instant updatedAt
) {
    public static FitnessPlanResponse from(FitnessPlan plan) {
        List<FitnessActivityResponse> items = plan.getActivities().stream()
            .map(FitnessActivityResponse::from)
            .toList();
        return new FitnessPlanResponse(
            plan.getId(),
            plan.getPlanName(),
            items,
            plan.getCreatedAt(),
            plan.getUpdatedAt()
        );
    }
}
