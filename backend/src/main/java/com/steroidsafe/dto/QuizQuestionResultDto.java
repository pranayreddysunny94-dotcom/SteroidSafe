package com.steroidsafe.dto;

public record QuizQuestionResultDto(
    Long questionId,
    String question,
    String category,
    String selectedOption,
    String correctOption,
    boolean correct,
    String explanation
) {}
