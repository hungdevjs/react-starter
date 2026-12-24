import axios from 'axios';

import { ACCESS_TOKEN } from '../utils/constants';
import envs from '../configs/env.config';

const { BACKEND_URL } = envs;

const api = axios.create({
  baseURL: BACKEND_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(ACCESS_TOKEN);

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  (err) => {
    const message = (err.response && err.response.data) || err.message;
    throw new Error(message);
  }
);

export default api;
