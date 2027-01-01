import apiClient from './apiClient';

export async function fetchFitnessPlans() {
  const { data } = await apiClient.get('/fitness/plans');
  return data;
}

export async function createFitnessPlan(payload) {
  const { data } = await apiClient.post('/fitness/plans', payload);
  return data;
}

export async function updateFitnessPlan(planId, payload) {
  const { data } = await apiClient.put(`/fitness/plans/${planId}`, payload);
  return data;
}

export async function deleteFitnessPlan(planId) {
  const { data } = await apiClient.delete(`/fitness/plans/${planId}`);
  return data;
}
