package com.steroidsafe.service;

import com.steroidsafe.dto.UpdateProfileRequest;
import com.steroidsafe.dto.UserProfileResponse;
import com.steroidsafe.dto.VerificationStatusResponse;
import com.steroidsafe.entity.User;
import com.steroidsafe.entity.VerificationHistory;
import com.steroidsafe.exception.ResourceNotFoundException;
import com.steroidsafe.repository.UserRepository;
import com.steroidsafe.repository.VerificationHistoryRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final VerificationHistoryRepository verificationHistoryRepository;

    public UserService(
        UserRepository userRepository,
        VerificationHistoryRepository verificationHistoryRepository
    ) {
        this.userRepository = userRepository;
        this.verificationHistoryRepository = verificationHistoryRepository;
    }

    @Transactional(readOnly = true)
    public UserProfileResponse getProfile(Long userId) {
        return UserProfileResponse.from(requireUser(userId));
    }

    @Transactional
    public UserProfileResponse updateProfile(Long userId, UpdateProfileRequest request) {
        User user = requireUser(userId);
        // Users may only update permitted profile fields — never role or verificationStatus
        user.setFullName(request.fullName().trim());
        user.setAgeGroup(request.ageGroup().trim());
        user.setOccupation(request.occupation().trim());
        user.setCity(request.city().trim());
        return UserProfileResponse.from(userRepository.save(user));
    }

    @Transactional(readOnly = true)
    public VerificationStatusResponse getVerificationStatus(Long userId) {
        User user = requireUser(userId);
        List<VerificationHistory> history = verificationHistoryRepository.findByUserIdWithUsers(userId);
        VerificationHistory latest = history.isEmpty() ? null : history.get(0);
        return new VerificationStatusResponse(
            user.getId(),
            user.getVerificationStatus().name(),
            latest != null ? latest.getReviewNote() : null,
            latest != null ? latest.getReviewedAt() : null
        );
    }

    public User requireUser(Long userId) {
        return userRepository.findById(userId)
            .orElseThrow(() -> new ResourceNotFoundException("User account not found."));
    }
}
