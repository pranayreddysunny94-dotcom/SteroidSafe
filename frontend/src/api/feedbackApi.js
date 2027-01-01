import apiClient from './apiClient';

export async function submitFeedback(payload) {
  const { data } = await apiClient.post('/feedback', payload);
  return data;
}

export async function fetchMyFeedback() {
  const { data } = await apiClient.get('/feedback/my');
  return data;
}
