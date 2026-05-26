import axios from 'axios';

const API_BASE = '/api';

const client = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach JWT token to every request if available
client.interceptors.request.use((config) => {
  const token = localStorage.getItem('algoplagx_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 responses globally
client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('algoplagx_token');
      localStorage.removeItem('algoplagx_user');
      // Redirect to login if not already there
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// ── Auth API ──────────────────────────────────────────
export const authAPI = {
  register: (data) => client.post('/auth/register', data),
  login: (data) => client.post('/auth/login', data),
  getProfile: () => client.get('/auth/profile'),
};

// ── Documents API ─────────────────────────────────────
export const documentsAPI = {
  upload: (formData) =>
    client.post('/documents/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  list: () => client.get('/documents'),
  get: (id) => client.get(`/documents/${id}`),
  delete: (id) => client.delete(`/documents/${id}`),
};

// ── Compare API ───────────────────────────────────────
export const compareAPI = {
  compareDocuments: (data) => client.post('/compare', data),
  compareText: (data) => client.post('/compare/text', data),
  getReports: () => client.get('/compare/reports'),
  getReport: (id) => client.get(`/compare/reports/${id}`),
  downloadPDF: (id) =>
    client.get(`/compare/reports/${id}/pdf`, { responseType: 'blob' }),
};

export default client;
