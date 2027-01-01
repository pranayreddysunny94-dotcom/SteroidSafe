package com.steroidsafe.dto;

import com.steroidsafe.entity.QuizQuestion;

/**
 * Public quiz question DTO — intentionally omits correctOption and explanation
 * so answers are never leaked before backend evaluation.
 */
public record QuizQuestionResponse(
    Long id,
    String category,
    String question,
    String optionA,
    String optionB,
    String optionC,
    String optionD,
    String difficulty
) {
    public static QuizQuestionResponse from(QuizQuestion q) {
        return new QuizQuestionResponse(
            q.getId(),
            q.getCategory(),
            q.getQuestion(),
            q.getOptionA(),
            q.getOptionB(),
            q.getOptionC(),
            q.getOptionD(),
            q.getDifficulty().name()
        );
    }
}
