import axios from 'axios';

const api = axios.create({
  baseURL: '/api'
});

// Automatically inject JWT token into requests
api.interceptors.request.use(
  (config) => {
    const userInfo = localStorage.getItem('nexus_user');
    if (userInfo) {
      try {
        const parsed = JSON.parse(userInfo);
        if (parsed.token) {
          config.headers.Authorization = `Bearer ${parsed.token}`;
        }
      } catch (e) {
        console.error('Failed to parse user info from localStorage', e);
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
