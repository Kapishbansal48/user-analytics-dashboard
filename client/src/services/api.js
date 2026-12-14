import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000,
});

export const trackPageVisit = async (data) => {
    const response = await api.post('/analytics/page-visit', data);
    return response.data;
};

export const trackPageExit = async (data) => {
    const response = await api.post('/analytics/page-exit', data);
    return response.data;
};

export const getDashboardAnalytics = async () => {
    const response = await api.get('/analytics/dashboard');
    return response.data;
};

export default api;
