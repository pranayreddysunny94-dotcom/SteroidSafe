package com.steroidsafe.repository;

import com.steroidsafe.entity.Feedback;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface FeedbackRepository extends JpaRepository<Feedback, Long> {
    List<Feedback> findByUserIdOrderByCreatedAtDesc(Long userId);

    @Query("""
        SELECT f FROM Feedback f
        LEFT JOIN FETCH f.user
        ORDER BY f.createdAt DESC
        """)
    List<Feedback> findAllWithUserOrderByCreatedAtDesc();

    @Query("SELECT AVG(f.rating) FROM Feedback f")
    Double findAverageRating();

    @Query("SELECT f.category, COUNT(f) FROM Feedback f GROUP BY f.category")
    List<Object[]> countGroupedByCategory();
}
