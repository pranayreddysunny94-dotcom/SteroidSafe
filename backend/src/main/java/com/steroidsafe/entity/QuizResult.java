package com.steroidsafe.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(
    name = "quiz_results",
    indexes = {
        @Index(name = "idx_quiz_results_user_id", columnList = "user_id"),
        @Index(name = "idx_quiz_results_completed_at", columnList = "completed_at")
    }
)
public class QuizResult {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false, foreignKey = @ForeignKey(name = "fk_quiz_results_user"))
    private User user;

    @Enumerated(EnumType.STRING)
    @Column(name = "quiz_level", nullable = false, length = 20)
    private Difficulty quizLevel;

    @Column(name = "total_questions", nullable = false)
    private Integer totalQuestions;

    @Column(name = "correct_answers", nullable = false)
    private Integer correctAnswers;

    @Column(name = "score_percentage", nullable = false)
    private Integer scorePercentage;

    @Column(name = "completed_at", nullable = false, updatable = false)
    private Instant completedAt;

    @PrePersist
    protected void onCreate() {
        this.completedAt = Instant.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public Difficulty getQuizLevel() { return quizLevel; }
    public void setQuizLevel(Difficulty quizLevel) { this.quizLevel = quizLevel; }

    public Integer getTotalQuestions() { return totalQuestions; }
    public void setTotalQuestions(Integer totalQuestions) { this.totalQuestions = totalQuestions; }

    public Integer getCorrectAnswers() { return correctAnswers; }
    public void setCorrectAnswers(Integer correctAnswers) { this.correctAnswers = correctAnswers; }

    public Integer getScorePercentage() { return scorePercentage; }
    public void setScorePercentage(Integer scorePercentage) { this.scorePercentage = scorePercentage; }

    public Instant getCompletedAt() { return completedAt; }
    public void setCompletedAt(Instant completedAt) { this.completedAt = completedAt; }
}
