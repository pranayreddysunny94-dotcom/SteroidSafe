package com.steroidsafe.controller;

import com.steroidsafe.dto.UpdateProfileRequest;
import com.steroidsafe.dto.UserProfileResponse;
import com.steroidsafe.dto.VerificationStatusResponse;
import com.steroidsafe.security.CustomUserDetails;
import com.steroidsafe.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/profile")
    public ResponseEntity<UserProfileResponse> getProfile(
        @AuthenticationPrincipal CustomUserDetails principal
    ) {
        return ResponseEntity.ok(userService.getProfile(principal.getId()));
    }

    @PutMapping("/profile")
    public ResponseEntity<UserProfileResponse> updateProfile(
        @AuthenticationPrincipal CustomUserDetails principal,
        @Valid @RequestBody UpdateProfileRequest request
    ) {
        return ResponseEntity.ok(userService.updateProfile(principal.getId(), request));
    }

    @GetMapping("/verification-status")
    public ResponseEntity<VerificationStatusResponse> getVerificationStatus(
        @AuthenticationPrincipal CustomUserDetails principal
    ) {
        return ResponseEntity.ok(userService.getVerificationStatus(principal.getId()));
    }
}
