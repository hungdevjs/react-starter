import api from './api';

export const getMe = () => api.get('/api/v1/auth/me');

export const login = ({ username, password }) => api.post('/api/v1/auth/login', { username, password });
