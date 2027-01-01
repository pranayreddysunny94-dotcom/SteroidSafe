package com.steroidsafe.service;

import com.steroidsafe.dto.FitnessActivityRequest;
import com.steroidsafe.dto.FitnessPlanRequest;
import com.steroidsafe.dto.FitnessPlanResponse;
import com.steroidsafe.entity.FitnessActivity;
import com.steroidsafe.entity.FitnessPlan;
import com.steroidsafe.entity.User;
import com.steroidsafe.exception.ResourceNotFoundException;
import com.steroidsafe.repository.FitnessPlanRepository;
import com.steroidsafe.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Collections;
import java.util.List;

@Service
public class FitnessPlanService {

    private final FitnessPlanRepository planRepository;
    private final UserRepository userRepository;

    public FitnessPlanService(FitnessPlanRepository planRepository, UserRepository userRepository) {
        this.planRepository = planRepository;
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public List<FitnessPlanResponse> getUserPlans(Long userId) {
        return planRepository.findByUserIdOrderByUpdatedAtDesc(userId)
            .stream()
            .map(FitnessPlanResponse::from)
            .toList();
    }

    @Transactional
    public FitnessPlanResponse createPlan(Long userId, FitnessPlanRequest request) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new ResourceNotFoundException("User account not found."));

        FitnessPlan plan = new FitnessPlan();
        plan.setUser(user);
        plan.setPlanName(request.planName().trim());
        plan.replaceActivities(mapActivities(request.activities()));

        return FitnessPlanResponse.from(planRepository.save(plan));
    }

    @Transactional
    public FitnessPlanResponse updatePlan(Long userId, Long planId, FitnessPlanRequest request) {
        FitnessPlan plan = planRepository.findByIdAndUserId(planId, userId)
            .orElseThrow(() -> new ResourceNotFoundException("Fitness plan not found."));

        plan.setPlanName(request.planName().trim());
        plan.replaceActivities(mapActivities(request.activities()));

        return FitnessPlanResponse.from(planRepository.save(plan));
    }

    @Transactional
    public void deletePlan(Long userId, Long planId) {
        FitnessPlan plan = planRepository.findByIdAndUserId(planId, userId)
            .orElseThrow(() -> new ResourceNotFoundException("Fitness plan not found."));
        planRepository.delete(plan);
    }

    private List<FitnessActivity> mapActivities(List<FitnessActivityRequest> requests) {
        if (requests == null || requests.isEmpty()) {
            return Collections.emptyList();
        }
        return requests.stream().map(req -> {
            FitnessActivity a = new FitnessActivity();
            a.setActivityDay(req.activityDay().trim());
            a.setActivityName(req.activityName().trim());
            a.setCategory(req.category().trim());
            a.setDurationMinutes(req.durationMinutes());
            return a;
        }).toList();
    }
}
