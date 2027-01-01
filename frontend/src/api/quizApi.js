import apiClient from './apiClient';

export async function fetchQuizQuestions(difficulty = 'BEGINNER') {
  const { data } = await apiClient.get('/quizzes/questions', {
    params: { difficulty: difficulty.toUpperCase() },
  });
  return data;
}

export async function submitQuizAnswers(payload) {
  const { data } = await apiClient.post('/quizzes/submit', payload);
  return data;
}

export async function fetchQuizHistory() {
  const { data } = await apiClient.get('/quizzes/history');
  return data;
}
