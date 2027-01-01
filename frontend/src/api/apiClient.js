import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:9090/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // Send HttpOnly JWT cookie automatically
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

export function extractApiError(error, fallback = 'Something went wrong. Please try again.') {
  if (!error) return fallback;
  if (error.response?.data?.message) {
    return error.response.data.message;
  }
  if (error.code === 'ERR_NETWORK') {
    return 'Cannot reach the SteroidSafe backend API. Make sure Spring Boot is running on http://localhost:9090.';
  }
  return error.message || fallback;
}

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      window.dispatchEvent(new CustomEvent('steroidsafe:unauthorized'));
    }
    return Promise.reject(error);
  }
);

export default apiClient;
