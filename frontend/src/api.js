import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8000/api/',
});

api.interceptors.request.use((config) => {
  const tokens = JSON.parse(localStorage.getItem('alg_tokens') || '{}');
  if (tokens.access) {
    config.headers.Authorization = `Bearer ${tokens.access}`;
  }
  return config;
});

export const setTokens = (data) => {
  localStorage.setItem('alg_tokens', JSON.stringify(data));
};

export const clearTokens = () => {
  localStorage.removeItem('alg_tokens');
};

export default api;
