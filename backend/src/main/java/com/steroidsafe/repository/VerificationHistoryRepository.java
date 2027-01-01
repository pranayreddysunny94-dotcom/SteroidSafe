package com.steroidsafe.repository;

import com.steroidsafe.entity.VerificationHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface VerificationHistoryRepository extends JpaRepository<VerificationHistory, Long> {
    @Query("""
        SELECT vh FROM VerificationHistory vh
        JOIN FETCH vh.user
        JOIN FETCH vh.admin
        ORDER BY vh.reviewedAt DESC
        """)
    List<VerificationHistory> findAllWithUsersOrderByReviewedAtDesc();

    @Query("""
        SELECT vh FROM VerificationHistory vh
        JOIN FETCH vh.user
        JOIN FETCH vh.admin
        WHERE vh.user.id = :userId
        ORDER BY vh.reviewedAt DESC
        """)
    List<VerificationHistory> findByUserIdWithUsers(@Param("userId") Long userId);
}
