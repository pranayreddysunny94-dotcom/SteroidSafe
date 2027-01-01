package com.steroidsafe.dto;

import com.steroidsafe.entity.QuizResult;
import java.time.Instant;

public record QuizResultResponse(
    Long id,
    String quizLevel,
    Integer totalQuestions,
    Integer correctAnswers,
    Integer scorePercentage,
    Instant completedAt
) {
    public static QuizResultResponse from(QuizResult r) {
        return new QuizResultResponse(
            r.getId(),
            r.getQuizLevel().name(),
            r.getTotalQuestions(),
            r.getCorrectAnswers(),
            r.getScorePercentage(),
            r.getCompletedAt()
        );
    }
}
