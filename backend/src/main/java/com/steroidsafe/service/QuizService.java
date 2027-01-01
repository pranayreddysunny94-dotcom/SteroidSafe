package com.steroidsafe.service;

import com.steroidsafe.dto.*;
import com.steroidsafe.entity.Difficulty;
import com.steroidsafe.entity.QuizQuestion;
import com.steroidsafe.entity.QuizResult;
import com.steroidsafe.entity.User;
import com.steroidsafe.exception.BadRequestException;
import com.steroidsafe.exception.ResourceNotFoundException;
import com.steroidsafe.repository.QuizQuestionRepository;
import com.steroidsafe.repository.QuizResultRepository;
import com.steroidsafe.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
public class QuizService {

    private final QuizQuestionRepository questionRepository;
    private final QuizResultRepository resultRepository;
    private final UserRepository userRepository;

    public QuizService(
        QuizQuestionRepository questionRepository,
        QuizResultRepository resultRepository,
        UserRepository userRepository
    ) {
        this.questionRepository = questionRepository;
        this.resultRepository = resultRepository;
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public List<QuizQuestionResponse> getQuestionsByDifficulty(String difficultyParam) {
        List<QuizQuestion> questions;
        if (difficultyParam == null || difficultyParam.isBlank() || difficultyParam.equalsIgnoreCase("ALL")) {
            questions = questionRepository.findAllByOrderByDifficultyAscIdAsc();
        } else {
            Difficulty difficulty = parseDifficulty(difficultyParam);
            questions = questionRepository.findByDifficultyOrderByIdAsc(difficulty);
        }
        return questions.stream().map(QuizQuestionResponse::from).toList();
    }

    @Transactional
    public QuizSubmissionResponse submitQuiz(Long userId, QuizSubmissionRequest request) {
        Difficulty difficulty = parseDifficulty(request.difficulty());
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new ResourceNotFoundException("User account not found."));

        List<Long> questionIds = request.answers().stream()
            .map(QuizSubmissionRequest.AnswerItem::questionId)
            .distinct()
            .toList();

        Map<Long, QuizQuestion> questionsById = questionRepository.findAllById(questionIds).stream()
            .collect(Collectors.toMap(QuizQuestion::getId, Function.identity()));

        if (questionsById.size() != questionIds.size()) {
            throw new BadRequestException("One or more submitted question IDs are invalid.");
        }

        int correctCount = 0;
        List<QuizQuestionResultDto> breakdown = new ArrayList<>();

        for (QuizSubmissionRequest.AnswerItem answer : request.answers()) {
            QuizQuestion q = questionsById.get(answer.questionId());
            String selected = answer.selectedOption().trim().toUpperCase();
            if (!List.of("A", "B", "C", "D").contains(selected)) {
                throw new BadRequestException("Selected option must be one of A, B, C, or D.");
            }
            boolean isCorrect = q.getCorrectOption().equalsIgnoreCase(selected);
            if (isCorrect) correctCount += 1;

            breakdown.add(new QuizQuestionResultDto(
                q.getId(),
                q.getQuestion(),
                q.getCategory(),
                selected,
                q.getCorrectOption(),
                isCorrect,
                q.getExplanation()
            ));
        }

        int total = request.answers().size();
        int incorrect = total - correctCount;
        int percentage = total > 0 ? (int) Math.round((correctCount * 100.0) / total) : 0;

        QuizResult result = new QuizResult();
        result.setUser(user);
        result.setQuizLevel(difficulty);
        result.setTotalQuestions(total);
        result.setCorrectAnswers(correctCount);
        result.setScorePercentage(percentage);
        QuizResult saved = resultRepository.save(result);

        return new QuizSubmissionResponse(
            saved.getId(),
            difficulty.name(),
            total,
            correctCount,
            incorrect,
            percentage,
            performanceLabel(percentage),
            saved.getCompletedAt(),
            breakdown
        );
    }

    @Transactional(readOnly = true)
    public List<QuizResultResponse> getUserQuizHistory(Long userId) {
        return resultRepository.findByUserIdOrderByCompletedAtDesc(userId)
            .stream()
            .map(QuizResultResponse::from)
            .toList();
    }

    @Transactional(readOnly = true)
    public QuizAdminStatsResponse getAdminQuizStats() {
        long totalAttempts = resultRepository.count();
        Double avgScore = resultRepository.findAverageScore();
        List<QuizAdminStatsResponse.LevelStat> byLevel = new ArrayList<>();
        for (Object[] row : resultRepository.findStatsGroupedByLevel()) {
            String level = String.valueOf(row[0]);
            long attempts = ((Number) row[1]).longValue();
            double avg = row[2] != null ? Math.round(((Number) row[2]).doubleValue() * 10.0) / 10.0 : 0.0;
            byLevel.add(new QuizAdminStatsResponse.LevelStat(level, attempts, avg));
        }
        return new QuizAdminStatsResponse(
            totalAttempts,
            avgScore != null ? Math.round(avgScore * 10.0) / 10.0 : 0.0,
            byLevel
        );
    }

    private Difficulty parseDifficulty(String value) {
        try {
            return Difficulty.fromInput(value);
        } catch (IllegalArgumentException ex) {
            throw new BadRequestException("Invalid difficulty level. Use BEGINNER, INTERMEDIATE, or ADVANCED.");
        }
    }

    private String performanceLabel(int percentage) {
        if (percentage >= 90) return "Excellent Awareness";
        if (percentage >= 75) return "Strong Foundation";
        if (percentage >= 50) return "Developing Awareness";
        return "Keep Learning";
    }
}
