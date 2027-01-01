package com.steroidsafe.repository;

import com.steroidsafe.entity.QuizResult;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface QuizResultRepository extends JpaRepository<QuizResult, Long> {
    List<QuizResult> findByUserIdOrderByCompletedAtDesc(Long userId);

    @Query("SELECT AVG(q.scorePercentage) FROM QuizResult q")
    Double findAverageScore();

    @Query("SELECT q.quizLevel, COUNT(q), AVG(q.scorePercentage) FROM QuizResult q GROUP BY q.quizLevel")
    List<Object[]> findStatsGroupedByLevel();
}
