import api from './api';

export const getMe = () => api.get('/v1/auth/me');
