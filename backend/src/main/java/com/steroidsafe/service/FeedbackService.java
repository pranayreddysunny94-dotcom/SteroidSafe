package com.steroidsafe.service;

import com.steroidsafe.dto.FeedbackRequest;
import com.steroidsafe.dto.FeedbackResponse;
import com.steroidsafe.entity.Feedback;
import com.steroidsafe.entity.User;
import com.steroidsafe.repository.FeedbackRepository;
import com.steroidsafe.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class FeedbackService {

    private final FeedbackRepository feedbackRepository;
    private final UserRepository userRepository;

    public FeedbackService(FeedbackRepository feedbackRepository, UserRepository userRepository) {
        this.feedbackRepository = feedbackRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public FeedbackResponse submitFeedback(FeedbackRequest request, Long nullableUserId) {
        Feedback feedback = new Feedback();
        if (nullableUserId != null) {
            User user = userRepository.findById(nullableUserId).orElse(null);
            feedback.setUser(user);
        }
        feedback.setRating(request.rating());
        feedback.setCategory(request.category().trim());
        feedback.setMessage(request.message().trim());

        Feedback saved = feedbackRepository.save(feedback);
        return FeedbackResponse.from(saved);
    }

    @Transactional(readOnly = true)
    public List<FeedbackResponse> getUserFeedback(Long userId) {
        return feedbackRepository.findByUserIdOrderByCreatedAtDesc(userId)
            .stream()
            .map(FeedbackResponse::from)
            .toList();
    }

    @Transactional(readOnly = true)
    public List<FeedbackResponse> getAllFeedback() {
        return feedbackRepository.findAllWithUserOrderByCreatedAtDesc()
            .stream()
            .map(FeedbackResponse::from)
            .toList();
    }
}
