package com.steroidsafe.repository;

import com.steroidsafe.entity.Difficulty;
import com.steroidsafe.entity.QuizQuestion;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface QuizQuestionRepository extends JpaRepository<QuizQuestion, Long> {
    List<QuizQuestion> findByDifficultyOrderByIdAsc(Difficulty difficulty);
    List<QuizQuestion> findAllByOrderByDifficultyAscIdAsc();
}
