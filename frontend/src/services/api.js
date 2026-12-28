import axios from 'axios';

export const API_BASE_URL = (
    import.meta.env.VITE_API_URL || 'http://localhost:8000'
).replace(/\/+$/, '');

const api = axios.create({
    baseURL: API_BASE_URL,
});

// ផ្ញើ Authorization: Bearer <token> ទៅជាមួយគ្រប់ Request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// បើ Token ផុតកំណត់ (401) សម្អាតទិន្នន័យចាស់ រួចបញ្ជូនទៅ /login
api.interceptors.response.use(
    (response) => response,
    (error) => {
        const url = error.config?.url || '';
        const isAuthEndpoint =
            url.includes('/auth/login.php') ||
            url.includes('/auth/register.php') ||
            url.includes('/auth/logout.php');

        if (
            error.response?.status === 401 &&
            !isAuthEndpoint &&
            localStorage.getItem('token')
        ) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            if (window.location.pathname !== '/login') {
                window.location.href = '/login';
            }
        }
        return Promise.reject(error);
    }
);

export default api;