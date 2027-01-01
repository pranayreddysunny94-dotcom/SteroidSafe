package com.steroidsafe.repository;

import com.steroidsafe.entity.FitnessPlan;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface FitnessPlanRepository extends JpaRepository<FitnessPlan, Long> {
    List<FitnessPlan> findByUserIdOrderByUpdatedAtDesc(Long userId);
    Optional<FitnessPlan> findByIdAndUserId(Long id, Long userId);
}
