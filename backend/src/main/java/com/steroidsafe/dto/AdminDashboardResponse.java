package com.steroidsafe.dto;

import java.util.Map;

public record AdminDashboardResponse(
    long totalUsers,
    long pendingRegistrations,
    long approvedRegistrations,
    long rejectedRegistrations,
    long totalFeedback,
    double averageFeedbackRating,
    long totalQuizAttempts,
    double averageQuizScore,
    Map<String, Long> feedbackByCategory
) {}
