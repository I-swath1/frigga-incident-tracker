import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api/incidents',
});

export const fetchIncidents = (filters = {}) => {
  const params = {};
  if (filters.status) params.status = filters.status;
  if (filters.severity) params.severity = filters.severity;
  return API.get('/', { params });
};

export const fetchStats = () => API.get('/stats');
export const createIncident = (data) => API.post('/', data);
export const updateIncident = (id, data) => API.patch(`/${id}`, data);
export const deleteIncident = (id) => API.delete(`/${id}`);
