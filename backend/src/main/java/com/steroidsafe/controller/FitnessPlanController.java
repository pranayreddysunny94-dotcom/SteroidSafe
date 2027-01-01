package com.steroidsafe.controller;

import com.steroidsafe.dto.FitnessPlanRequest;
import com.steroidsafe.dto.FitnessPlanResponse;
import com.steroidsafe.security.CustomUserDetails;
import com.steroidsafe.service.FitnessPlanService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/fitness/plans")
public class FitnessPlanController {

    private final FitnessPlanService fitnessPlanService;

    public FitnessPlanController(FitnessPlanService fitnessPlanService) {
        this.fitnessPlanService = fitnessPlanService;
    }

    @GetMapping
    public ResponseEntity<List<FitnessPlanResponse>> getPlans(
        @AuthenticationPrincipal CustomUserDetails principal
    ) {
        return ResponseEntity.ok(fitnessPlanService.getUserPlans(principal.getId()));
    }

    @PostMapping
    public ResponseEntity<FitnessPlanResponse> createPlan(
        @AuthenticationPrincipal CustomUserDetails principal,
        @Valid @RequestBody FitnessPlanRequest request
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
            .body(fitnessPlanService.createPlan(principal.getId(), request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<FitnessPlanResponse> updatePlan(
        @AuthenticationPrincipal CustomUserDetails principal,
        @PathVariable Long id,
        @Valid @RequestBody FitnessPlanRequest request
    ) {
        return ResponseEntity.ok(fitnessPlanService.updatePlan(principal.getId(), id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deletePlan(
        @AuthenticationPrincipal CustomUserDetails principal,
        @PathVariable Long id
    ) {
        fitnessPlanService.deletePlan(principal.getId(), id);
        return ResponseEntity.ok(Map.of("message", "Fitness plan deleted."));
    }
}
