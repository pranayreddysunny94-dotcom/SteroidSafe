package com.steroidsafe.service;

import com.steroidsafe.dto.AdminDashboardResponse;
import com.steroidsafe.dto.UserProfileResponse;
import com.steroidsafe.dto.VerificationHistoryResponse;
import com.steroidsafe.entity.User;
import com.steroidsafe.entity.VerificationHistory;
import com.steroidsafe.entity.VerificationStatus;
import com.steroidsafe.exception.BadRequestException;
import com.steroidsafe.exception.ResourceNotFoundException;
import com.steroidsafe.repository.FeedbackRepository;
import com.steroidsafe.repository.QuizResultRepository;
import com.steroidsafe.repository.UserRepository;
import com.steroidsafe.repository.VerificationHistoryRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class AdminService {

    private final UserRepository userRepository;
    private final VerificationHistoryRepository verificationHistoryRepository;
    private final FeedbackRepository feedbackRepository;
    private final QuizResultRepository quizResultRepository;

    public AdminService(
        UserRepository userRepository,
        VerificationHistoryRepository verificationHistoryRepository,
        FeedbackRepository feedbackRepository,
        QuizResultRepository quizResultRepository
    ) {
        this.userRepository = userRepository;
        this.verificationHistoryRepository = verificationHistoryRepository;
        this.feedbackRepository = feedbackRepository;
        this.quizResultRepository = quizResultRepository;
    }

    @Transactional(readOnly = true)
    public List<UserProfileResponse> listUsers(String search, String statusParam) {
        VerificationStatus status = parseStatusFilter(statusParam);
        String cleanSearch = (search == null || search.isBlank()) ? null : search.trim();
        return userRepository.searchUsers(status, cleanSearch)
            .stream()
            .map(UserProfileResponse::from)
            .toList();
    }

    @Transactional(readOnly = true)
    public UserProfileResponse getUserById(Long userId) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new ResourceNotFoundException("User not found with ID: " + userId));
        return UserProfileResponse.from(user);
    }

    @Transactional
    public UserProfileResponse updateVerificationStatus(
        Long targetUserId,
        Long adminId,
        VerificationStatus newStatus,
        String reviewNote
    ) {
        User targetUser = userRepository.findById(targetUserId)
            .orElseThrow(() -> new ResourceNotFoundException("User not found with ID: " + targetUserId));
        User admin = userRepository.findById(adminId)
            .orElseThrow(() -> new ResourceNotFoundException("Administrator account not found."));

        VerificationStatus previousStatus = targetUser.getVerificationStatus();
        targetUser.setVerificationStatus(newStatus);
        User updated = userRepository.save(targetUser);

        VerificationHistory audit = new VerificationHistory();
        audit.setUser(updated);
        audit.setAdmin(admin);
        audit.setPreviousStatus(previousStatus);
        audit.setNewStatus(newStatus);
        audit.setReviewNote(reviewNote != null ? reviewNote.trim() : null);
        verificationHistoryRepository.save(audit);

        return UserProfileResponse.from(updated);
    }

    @Transactional(readOnly = true)
    public List<VerificationHistoryResponse> getVerificationHistory() {
        return verificationHistoryRepository.findAllWithUsersOrderByReviewedAtDesc()
            .stream()
            .map(VerificationHistoryResponse::from)
            .toList();
    }

    @Transactional(readOnly = true)
    public AdminDashboardResponse getDashboardStats() {
        long totalUsers = userRepository.count();
        long pending = userRepository.countByVerificationStatus(VerificationStatus.PENDING);
        long approved = userRepository.countByVerificationStatus(VerificationStatus.APPROVED);
        long rejected = userRepository.countByVerificationStatus(VerificationStatus.REJECTED);
        long totalFeedback = feedbackRepository.count();
        Double avgFeedback = feedbackRepository.findAverageRating();
        long totalQuizAttempts = quizResultRepository.count();
        Double avgQuizScore = quizResultRepository.findAverageScore();

        Map<String, Long> feedbackByCategory = new LinkedHashMap<>();
        for (Object[] row : feedbackRepository.countGroupedByCategory()) {
            feedbackByCategory.put(String.valueOf(row[0]), ((Number) row[1]).longValue());
        }

        return new AdminDashboardResponse(
            totalUsers,
            pending,
            approved,
            rejected,
            totalFeedback,
            avgFeedback != null ? Math.round(avgFeedback * 10.0) / 10.0 : 0.0,
            totalQuizAttempts,
            avgQuizScore != null ? Math.round(avgQuizScore * 10.0) / 10.0 : 0.0,
            feedbackByCategory
        );
    }

    private VerificationStatus parseStatusFilter(String statusParam) {
        if (statusParam == null || statusParam.isBlank() || statusParam.equalsIgnoreCase("ALL")) {
            return null;
        }
        try {
            return VerificationStatus.valueOf(statusParam.trim().toUpperCase());
        } catch (IllegalArgumentException ex) {
            throw new BadRequestException("Invalid verification status filter: " + statusParam);
        }
    }
}
