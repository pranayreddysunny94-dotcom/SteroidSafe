import apiClient from './apiClient';

export async function fetchUserProfile() {
  const { data } = await apiClient.get('/users/profile');
  return data;
}

export async function updateUserProfile(payload) {
  const { data } = await apiClient.put('/users/profile', payload);
  return data;
}

export async function fetchVerificationStatus() {
  const { data } = await apiClient.get('/users/verification-status');
  return data;
}
