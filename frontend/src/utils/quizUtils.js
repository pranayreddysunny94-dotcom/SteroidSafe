/**
 * Pure helper functions for quiz filtering, scoring, and tier evaluation.
 */

export function getQuestionsByLevel(allQuestions, level) {
  if (!level || level === 'All') return allQuestions;
  const matched = allQuestions.filter((q) => q.level === level);
  // Ensure every level provides a well-rounded assessment
  return matched;
}

export function calculateQuizResults(questions, answersMap) {
  const total = questions.length;
  let correct = 0;
  let incorrect = 0;

  const categoryStats = {};

  questions.forEach((question) => {
    const selectedIndex = answersMap[question.id];
    const isCorrect = selectedIndex === question.correctIndex;
    if (isCorrect) correct += 1;
    else incorrect += 1;

    if (!categoryStats[question.category]) {
      categoryStats[question.category] = { total: 0, correct: 0 };
    }
    categoryStats[question.category].total += 1;
    if (isCorrect) categoryStats[question.category].correct += 1;
  });

  const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
  const performance = getPerformanceTier(percentage);

  return {
    total,
    correct,
    incorrect,
    percentage,
    performance,
    categoryStats,
  };
}

export function getPerformanceTier(percentage) {
  if (percentage >= 90) {
    return {
      label: 'Excellent Awareness',
      badge: 'success',
      message:
        'You demonstrated a strong grasp of steroid risks, misconceptions, and safe fitness fundamentals.',
    };
  }
  if (percentage >= 75) {
    return {
      label: 'Strong Foundation',
      badge: 'mint',
      message:
        'Great job. You understand most key safety principles—reviewing a couple of explanations will sharpen your knowledge further.',
    };
  }
  if (percentage >= 50) {
    return {
      label: 'Developing Awareness',
      badge: 'warning',
      message:
        'A solid start. Exploring the Health Risk Explorer and Myth vs Fact module can help clarify the remaining concepts.',
    };
  }
  return {
    label: 'Keep Learning',
    badge: 'danger',
    message:
      'There are several important safety myths worth revisiting. Take a look at About, Health Risks, and Safe Fitness, then try again.',
  };
}

export function formatShortDate(isoDate) {
  if (!isoDate) return '';
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function getWeekdayBucket(isoDate) {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return 'Sun';
  return days[d.getDay()];
}
