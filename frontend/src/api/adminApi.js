import apiClient from './apiClient';

export async function fetchAdminDashboard() {
  const { data } = await apiClient.get('/admin/dashboard');
  return data;
}

export async function fetchAdminUsers({ search = '', status = '' } = {}) {
  const params = {};
  if (search.trim()) params.search = search.trim();
  if (status && status !== 'ALL') params.status = status;
  const { data } = await apiClient.get('/admin/users', { params });
  return data;
}

export async function fetchAdminUserById(userId) {
  const { data } = await apiClient.get(`/admin/users/${userId}`);
  return data;
}

export async function approveRegistration(userId, reviewNote = '') {
  const { data } = await apiClient.put(`/admin/users/${userId}/approve`, { reviewNote });
  return data;
}

export async function rejectRegistration(userId, reviewNote = '') {
  const { data } = await apiClient.put(`/admin/users/${userId}/reject`, { reviewNote });
  return data;
}

export async function fetchVerificationHistory() {
  const { data } = await apiClient.get('/admin/verification-history');
  return data;
}

export async function fetchAdminFeedback() {
  const { data } = await apiClient.get('/admin/feedback');
  return data;
}

export async function fetchAdminQuizStats() {
  const { data } = await apiClient.get('/admin/quizzes/statistics');
  return data;
}
