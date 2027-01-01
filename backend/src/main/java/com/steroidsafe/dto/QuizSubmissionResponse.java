package com.steroidsafe.dto;

import java.time.Instant;
import java.util.List;

public record QuizSubmissionResponse(
    Long resultId,
    String difficulty,
    int totalQuestions,
    int correctAnswers,
    int incorrectAnswers,
    int scorePercentage,
    String performanceLabel,
    Instant completedAt,
    List<QuizQuestionResultDto> breakdown
) {}
