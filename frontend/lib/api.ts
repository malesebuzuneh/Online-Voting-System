import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data: { name: string; email: string; password: string; role: string }) =>
    api.post('/auth/register', data),
  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
  getUser: () => api.get('/user'),
};

export const electionAPI = {
  getAll: () => api.get('/elections'),
  getById: (id: number) => api.get(`/elections/${id}`),
  create: (data: any) => api.post('/elections', data),
  addCandidate: (id: number, data: any) => api.post(`/elections/${id}/candidates`, data),
  assignVoters: (id: number, voterIds: number[]) =>
    api.post(`/elections/${id}/voters`, { voter_ids: voterIds }),
};

export const voteAPI = {
  cast: (data: { election_id: number; candidate_id: number }) =>
    api.post('/votes', data),
  checkStatus: (electionId: number) => api.get(`/votes/status/${electionId}`),
};

export const resultAPI = {
  get: (electionId: number) => api.get(`/results/${electionId}`),
  export: (electionId: number) => api.get(`/results/${electionId}/export`),
};

export default api;
