package com.steroidsafe.dto;

import java.util.List;

public record QuizAdminStatsResponse(
    long totalAttempts,
    double averageScore,
    List<LevelStat> byLevel
) {
    public record LevelStat(String level, long attempts, double averageScore) {}
}
