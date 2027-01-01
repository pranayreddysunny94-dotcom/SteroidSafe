package com.steroidsafe.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;

import java.util.List;

public record QuizSubmissionRequest(
    @NotBlank(message = "Quiz difficulty level is required.")
    String difficulty,

    @NotEmpty(message = "At least one answer is required.")
    @Valid
    List<AnswerItem> answers
) {
    public record AnswerItem(
        @NotNull(message = "Question ID is required.")
        Long questionId,

        @NotBlank(message = "Selected option is required.")
        String selectedOption
    ) {}
}
