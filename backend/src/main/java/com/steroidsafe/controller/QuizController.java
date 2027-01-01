package com.steroidsafe.controller;

import com.steroidsafe.dto.QuizQuestionResponse;
import com.steroidsafe.dto.QuizResultResponse;
import com.steroidsafe.dto.QuizSubmissionRequest;
import com.steroidsafe.dto.QuizSubmissionResponse;
import com.steroidsafe.security.CustomUserDetails;
import com.steroidsafe.service.QuizService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/quizzes")
public class QuizController {

    private final QuizService quizService;

    public QuizController(QuizService quizService) {
        this.quizService = quizService;
    }

    @GetMapping("/questions")
    public ResponseEntity<List<QuizQuestionResponse>> getQuestions(
        @RequestParam(required = false) String difficulty
    ) {
        return ResponseEntity.ok(quizService.getQuestionsByDifficulty(difficulty));
    }

    @PostMapping("/submit")
    public ResponseEntity<QuizSubmissionResponse> submitQuiz(
        @AuthenticationPrincipal CustomUserDetails principal,
        @Valid @RequestBody QuizSubmissionRequest request
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
            .body(quizService.submitQuiz(principal.getId(), request));
    }

    @GetMapping("/history")
    public ResponseEntity<List<QuizResultResponse>> getHistory(
        @AuthenticationPrincipal CustomUserDetails principal
    ) {
        return ResponseEntity.ok(quizService.getUserQuizHistory(principal.getId()));
    }
}
