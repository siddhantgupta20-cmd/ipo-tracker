import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const ipoService = {
  getAll: () => api.get('/ipos'),
  getUpcoming: () => api.get('/ipos/upcoming'),
  getOpen: () => api.get('/ipos/open'),
  getListed: () => api.get('/ipos/listed'),
  getById: (id) => api.get(`/ipos/${id}`),
  checkAllotment: (ipoId, panNumber, applicationNumber) => 
    api.post(`/check-allotment`, { ipoId, panNumber, applicationNumber })
};

export default api;
