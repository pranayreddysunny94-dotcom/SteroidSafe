package com.steroidsafe.controller;

import com.steroidsafe.dto.FeedbackRequest;
import com.steroidsafe.dto.FeedbackResponse;
import com.steroidsafe.security.CustomUserDetails;
import com.steroidsafe.service.FeedbackService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/feedback")
public class FeedbackController {

    private final FeedbackService feedbackService;

    public FeedbackController(FeedbackService feedbackService) {
        this.feedbackService = feedbackService;
    }

    @PostMapping
    public ResponseEntity<FeedbackResponse> submit(
        @Valid @RequestBody FeedbackRequest request,
        @AuthenticationPrincipal CustomUserDetails principal
    ) {
        Long userId = principal != null ? principal.getId() : null;
        return ResponseEntity.status(HttpStatus.CREATED)
            .body(feedbackService.submitFeedback(request, userId));
    }

    @GetMapping("/my")
    public ResponseEntity<List<FeedbackResponse>> getMyFeedback(
        @AuthenticationPrincipal CustomUserDetails principal
    ) {
        return ResponseEntity.ok(feedbackService.getUserFeedback(principal.getId()));
    }
}
