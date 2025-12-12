import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5678/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Posts API
export const postsAPI = {
  getAll: (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.search) params.append('search', filters.search);
    if (filters.source) params.append('source', filters.source);
    if (filters.startDate) params.append('startDate', filters.startDate);
    if (filters.endDate) params.append('endDate', filters.endDate);
    if (filters.page) params.append('page', filters.page);
    if (filters.limit) params.append('limit', filters.limit);
    
    return api.get(`/posts?${params.toString()}`);
  },
  getById: (id) => api.get(`/posts/${id}`),
  saveForLater: (id) => api.post(`/posts/${id}/save`),
  removeSaved: (id) => api.delete(`/posts/${id}/save`),
  getSaved: () => api.get('/posts/saved/all'),
};

// Drafts API
export const draftsAPI = {
  getAll: () => api.get('/drafts'),
  getById: (id) => api.get(`/drafts/${id}`),
  create: (data) => api.post('/drafts', data),
  update: (id, data) => api.put(`/drafts/${id}`, data),
  delete: (id) => api.delete(`/drafts/${id}`),
  publish: (id) => api.post(`/drafts/${id}/publish`),
};

// Sources API
export const sourcesAPI = {
  getAll: () => api.get('/sources'),
  create: (data) => api.post('/sources', data),
  update: (id, data) => api.put(`/sources/${id}`, data),
  delete: (id) => api.delete(`/sources/${id}`),
  toggleActive: (id) => api.patch(`/sources/${id}/toggle`),
};

// Settings API
export const settingsAPI = {
  getAll: () => api.get('/settings'),
  update: (data) => api.post('/settings', data),
};

// Logs API
export const logsAPI = {
  getAll: (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.level) params.append('level', filters.level);
    if (filters.limit) params.append('limit', filters.limit);
    return api.get(`/logs?${params.toString()}`);
  },
  clear: () => api.post('/logs/clear'),
};

// Scheduler API
export const schedulerAPI = {
  fetchNow: () => api.post('/fetch-now'),
  publishNow: (id) => api.post(`/publish-now/${id}`),
  resetScheduler: () => api.post('/scheduler/reset'),
};

export default api;
