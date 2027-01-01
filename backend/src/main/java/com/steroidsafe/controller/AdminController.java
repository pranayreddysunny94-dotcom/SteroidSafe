package com.steroidsafe.controller;

import com.steroidsafe.dto.*;
import com.steroidsafe.entity.VerificationStatus;
import com.steroidsafe.security.CustomUserDetails;
import com.steroidsafe.service.AdminService;
import com.steroidsafe.service.FeedbackService;
import com.steroidsafe.service.QuizService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final AdminService adminService;
    private final FeedbackService feedbackService;
    private final QuizService quizService;

    public AdminController(
        AdminService adminService,
        FeedbackService feedbackService,
        QuizService quizService
    ) {
        this.adminService = adminService;
        this.feedbackService = feedbackService;
        this.quizService = quizService;
    }

    @GetMapping("/users")
    public ResponseEntity<List<UserProfileResponse>> listUsers(
        @RequestParam(required = false) String search,
        @RequestParam(required = false) String status
    ) {
        return ResponseEntity.ok(adminService.listUsers(search, status));
    }

    @GetMapping("/users/{id}")
    public ResponseEntity<UserProfileResponse> getUser(@PathVariable Long id) {
        return ResponseEntity.ok(adminService.getUserById(id));
    }

    @PutMapping("/users/{id}/approve")
    public ResponseEntity<UserProfileResponse> approveUser(
        @PathVariable Long id,
        @AuthenticationPrincipal CustomUserDetails admin,
        @Valid @RequestBody(required = false) VerificationDecisionRequest request
    ) {
        String note = request != null ? request.reviewNote() : null;
        return ResponseEntity.ok(
            adminService.updateVerificationStatus(id, admin.getId(), VerificationStatus.APPROVED, note)
        );
    }

    @PutMapping("/users/{id}/reject")
    public ResponseEntity<UserProfileResponse> rejectUser(
        @PathVariable Long id,
        @AuthenticationPrincipal CustomUserDetails admin,
        @Valid @RequestBody(required = false) VerificationDecisionRequest request
    ) {
        String note = request != null ? request.reviewNote() : null;
        return ResponseEntity.ok(
            adminService.updateVerificationStatus(id, admin.getId(), VerificationStatus.REJECTED, note)
        );
    }

    @GetMapping("/verification-history")
    public ResponseEntity<List<VerificationHistoryResponse>> getVerificationHistory() {
        return ResponseEntity.ok(adminService.getVerificationHistory());
    }

    @GetMapping("/dashboard")
    public ResponseEntity<AdminDashboardResponse> getDashboard() {
        return ResponseEntity.ok(adminService.getDashboardStats());
    }

    @GetMapping("/feedback")
    public ResponseEntity<List<FeedbackResponse>> getAllFeedback() {
        return ResponseEntity.ok(feedbackService.getAllFeedback());
    }

    @GetMapping("/quizzes/statistics")
    public ResponseEntity<QuizAdminStatsResponse> getQuizStats() {
        return ResponseEntity.ok(quizService.getAdminQuizStats());
    }
}
