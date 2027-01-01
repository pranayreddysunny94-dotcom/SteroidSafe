package com.steroidsafe.service;

import com.steroidsafe.dto.AuthResponse;
import com.steroidsafe.dto.LoginRequest;
import com.steroidsafe.dto.RegisterRequest;
import com.steroidsafe.dto.UserProfileResponse;
import com.steroidsafe.entity.Role;
import com.steroidsafe.entity.User;
import com.steroidsafe.entity.VerificationStatus;
import com.steroidsafe.exception.BadRequestException;
import com.steroidsafe.exception.ConflictException;
import com.steroidsafe.exception.UnauthorizedException;
import com.steroidsafe.repository.UserRepository;
import com.steroidsafe.security.CustomUserDetails;
import com.steroidsafe.security.JwtService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseCookie;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Duration;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final String cookieName;
    private final boolean cookieSecure;
    private final String cookieSameSite;

    public AuthService(
        UserRepository userRepository,
        PasswordEncoder passwordEncoder,
        JwtService jwtService,
        @Value("${app.jwt.cookie-name:steroidsafe_token}") String cookieName,
        @Value("${app.jwt.cookie-secure:false}") boolean cookieSecure,
        @Value("${app.jwt.cookie-same-site:Lax}") String cookieSameSite
    ) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.cookieName = cookieName;
        this.cookieSecure = cookieSecure;
        this.cookieSameSite = cookieSameSite;
    }

    @Transactional
    public AuthSessionResult register(RegisterRequest request) {
        if (!request.password().equals(request.confirmPassword())) {
            throw new BadRequestException("Password and confirm password do not match.");
        }

        String normalizedEmail = request.email().trim().toLowerCase();
        if (userRepository.existsByEmail(normalizedEmail)) {
            throw new ConflictException("An account with this email address is already registered.");
        }

        User user = new User();
        user.setFullName(request.fullName().trim());
        user.setEmail(normalizedEmail);
        user.setPasswordHash(passwordEncoder.encode(request.password()));
        user.setAgeGroup(request.ageGroup().trim());
        user.setOccupation(request.occupation().trim());
        user.setCity(request.city().trim());
        // Always assign USER role and PENDING status on public registration
        user.setRole(Role.USER);
        user.setVerificationStatus(VerificationStatus.PENDING);

        User saved = userRepository.save(user);
        String token = jwtService.generateToken(new CustomUserDetails(saved));

        return new AuthSessionResult(
            new AuthResponse("Registration successful. Your account is pending verification.", UserProfileResponse.from(saved)),
            buildAuthCookie(token)
        );
    }

    @Transactional(readOnly = true)
    public AuthSessionResult login(LoginRequest request) {
        String normalizedEmail = request.email().trim().toLowerCase();
        User user = userRepository.findByEmail(normalizedEmail)
            .orElseThrow(() -> new UnauthorizedException("Invalid email or password."));

        if (!passwordEncoder.matches(request.password(), user.getPasswordHash())) {
            throw new UnauthorizedException("Invalid email or password.");
        }

        String token = jwtService.generateToken(new CustomUserDetails(user));
        return new AuthSessionResult(
            new AuthResponse("Login successful.", UserProfileResponse.from(user)),
            buildAuthCookie(token)
        );
    }

    @Transactional(readOnly = true)
    public UserProfileResponse getCurrentUser(Long userId) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new UnauthorizedException("Account not found."));
        return UserProfileResponse.from(user);
    }

    public ResponseCookie buildAuthCookie(String token) {
        return ResponseCookie.from(cookieName, token)
            .httpOnly(true)
            .secure(cookieSecure)
            .path("/")
            .maxAge(Duration.ofMillis(jwtService.getExpirationMs()))
            .sameSite(cookieSameSite)
            .build();
    }

    public ResponseCookie buildClearCookie() {
        return ResponseCookie.from(cookieName, "")
            .httpOnly(true)
            .secure(cookieSecure)
            .path("/")
            .maxAge(Duration.ZERO)
            .sameSite(cookieSameSite)
            .build();
    }

    public record AuthSessionResult(AuthResponse response, ResponseCookie cookie) {}
}
