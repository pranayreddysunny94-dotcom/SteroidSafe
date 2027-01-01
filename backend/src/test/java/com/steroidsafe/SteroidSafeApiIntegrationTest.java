package com.steroidsafe;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.http.Cookie;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class SteroidSafeApiIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void fullEndToEndWorkflow_Auth_AdminVerification_Quiz_Feedback_Fitness() throws Exception {
        // 1. Unauthenticated /api/auth/me -> 401
        mockMvc.perform(get("/api/auth/me"))
            .andExpect(status().isUnauthorized());

        // 2. Register a USER account
        String registerJson = """
            {
              "fullName": "Priya Nair",
              "email": "priya@example.test",
              "password": "StrongPass1!",
              "confirmPassword": "StrongPass1!",
              "ageGroup": "18–24",
              "occupation": "Student",
              "city": "Pune"
            }
            """;

        MvcResult regResult = mockMvc.perform(post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(registerJson))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.user.email").value("priya@example.test"))
            .andExpect(jsonPath("$.user.role").value("USER"))
            .andExpect(jsonPath("$.user.verificationStatus").value("PENDING"))
            .andExpect(jsonPath("$.user.passwordHash").doesNotExist())
            .andReturn();

        Cookie userCookie = regResult.getResponse().getCookie("steroidsafe_token");
        assertThat(userCookie).isNotNull();
        assertThat(userCookie.isHttpOnly()).isTrue();
        Long userId = objectMapper.readTree(regResult.getResponse().getContentAsString())
            .path("user").path("id").asLong();

        // 3. Duplicate registration -> 409 Conflict
        mockMvc.perform(post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(registerJson))
            .andExpect(status().isConflict());

        // 4. Invalid login -> 401 Unauthorized
        mockMvc.perform(post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"priya@example.test\",\"password\":\"WrongPass1!\"}"))
            .andExpect(status().isUnauthorized());

        // 5. Invalid token -> 401 Unauthorized
        mockMvc.perform(get("/api/auth/me")
                .header("Authorization", "Bearer invalid.jwt.token"))
            .andExpect(status().isUnauthorized());

        // 6. Ordinary USER cannot access admin endpoints -> 403 Forbidden
        mockMvc.perform(get("/api/admin/users").cookie(userCookie))
            .andExpect(status().isForbidden());
        mockMvc.perform(put("/api/admin/users/" + userId + "/approve").cookie(userCookie))
            .andExpect(status().isForbidden());

        // 7. Quiz questions must NOT leak correctOption before submission
        MvcResult qRes = mockMvc.perform(get("/api/quizzes/questions?difficulty=BEGINNER"))
            .andExpect(status().isOk())
            .andReturn();
        JsonNode qArray = objectMapper.readTree(qRes.getResponse().getContentAsString());
        assertThat(qArray.size()).isEqualTo(8);
        assertThat(qArray.get(0).has("correctOption")).isFalse();
        assertThat(qArray.get(0).has("explanation")).isFalse();

        // 8. Submit quiz as USER and verify history persistence
        long firstQId = qArray.get(0).path("id").asLong();
        String submitQuizJson = """
            {
              "difficulty": "BEGINNER",
              "answers": [
                { "questionId": %d, "selectedOption": "B" }
              ]
            }
            """.formatted(firstQId);

        mockMvc.perform(post("/api/quizzes/submit")
                .cookie(userCookie)
                .contentType(MediaType.APPLICATION_JSON)
                .content(submitQuizJson))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.correctAnswers").value(1))
            .andExpect(jsonPath("$.scorePercentage").value(100))
            .andExpect(jsonPath("$.breakdown[0].correctOption").value("B"));

        mockMvc.perform(get("/api/quizzes/history").cookie(userCookie))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].scorePercentage").value(100));

        // 9. Submit anonymous feedback and user-linked feedback
        mockMvc.perform(post("/api/feedback")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"rating\":5,\"category\":\"Educational content\",\"message\":\"Clear and helpful steroid awareness content.\"}"))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.userName").value("Anonymous"));

        mockMvc.perform(post("/api/feedback")
                .cookie(userCookie)
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"rating\":4,\"category\":\"Quiz experience\",\"message\":\"Really enjoyed the instant explanations after submitting.\"}"))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.userEmail").value("priya@example.test"));

        mockMvc.perform(get("/api/feedback/my").cookie(userCookie))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.length()").value(1));

        // 10. Fitness plan CRUD
        MvcResult planRes = mockMvc.perform(post("/api/fitness/plans")
                .cookie(userCookie)
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "planName": "Balanced Weekly Plan",
                      "activities": [
                        { "activityDay": "Monday", "activityName": "Full-Body Strength", "category": "Strength Training", "durationMinutes": 45 }
                      ]
                    }
                    """))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.planName").value("Balanced Weekly Plan"))
            .andReturn();
        Long planId = objectMapper.readTree(planRes.getResponse().getContentAsString()).path("id").asLong();

        mockMvc.perform(put("/api/fitness/plans/" + planId)
                .cookie(userCookie)
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "planName": "Updated Weekly Plan",
                      "activities": [
                        { "activityDay": "Tuesday", "activityName": "Brisk Walk", "category": "Cardio", "durationMinutes": 35 }
                      ]
                    }
                    """))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.planName").value("Updated Weekly Plan"))
            .andExpect(jsonPath("$.activities[0].activityDay").value("Tuesday"));

        mockMvc.perform(delete("/api/fitness/plans/" + planId).cookie(userCookie))
            .andExpect(status().isOk());

        // 11. Admin login via initialized env-var account & approve user
        MvcResult adminLogin = mockMvc.perform(post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"admin@steroidsafe.test\",\"password\":\"AdminTestPassword123!\"}"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.user.role").value("ADMIN"))
            .andReturn();
        Cookie adminCookie = adminLogin.getResponse().getCookie("steroidsafe_token");
        assertThat(adminCookie).isNotNull();

        mockMvc.perform(put("/api/admin/users/" + userId + "/approve")
                .cookie(adminCookie)
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"reviewNote\":\"Verified student registration.\"}"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.verificationStatus").value("APPROVED"));

        // Verify user sees updated APPROVED status + review note
        mockMvc.perform(get("/api/users/verification-status").cookie(userCookie))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.verificationStatus").value("APPROVED"))
            .andExpect(jsonPath("$.latestReviewNote").value("Verified student registration."));

        // Admin audit history, feedback, quiz stats & dashboard
        mockMvc.perform(get("/api/admin/verification-history").cookie(adminCookie))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].previousStatus").value("PENDING"))
            .andExpect(jsonPath("$[0].newStatus").value("APPROVED"));

        mockMvc.perform(get("/api/admin/dashboard").cookie(adminCookie))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.totalUsers").value(2))
            .andExpect(jsonPath("$.approvedRegistrations").value(2))
            .andExpect(jsonPath("$.totalFeedback").value(2))
            .andExpect(jsonPath("$.totalQuizAttempts").value(1));

        mockMvc.perform(get("/api/admin/quizzes/statistics").cookie(adminCookie))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.totalAttempts").value(1));

        mockMvc.perform(get("/api/admin/feedback").cookie(adminCookie))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.length()").value(2));
    }
}
