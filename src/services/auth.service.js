import api from './api';

export const getMe = () => api.get('/v1/auth/me');

export const login = ({ username, password }) => api.post('/v1/auth/login', { username, password });
