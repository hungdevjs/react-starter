import api from './api';

export const getStocks = (params) => api.get('/api/v1/stocks', { params });
