package com.steroidsafe.repository;

import com.steroidsafe.entity.User;
import com.steroidsafe.entity.VerificationStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    boolean existsByEmail(String email);
    long countByVerificationStatus(VerificationStatus status);

    @Query("""
        SELECT u FROM User u
        WHERE (:status IS NULL OR u.verificationStatus = :status)
          AND (:search IS NULL OR LOWER(u.fullName) LIKE LOWER(CONCAT('%', :search, '%'))
               OR LOWER(u.email) LIKE LOWER(CONCAT('%', :search, '%')))
        ORDER BY u.createdAt DESC
        """)
    List<User> searchUsers(
        @Param("status") VerificationStatus status,
        @Param("search") String search
    );
}
