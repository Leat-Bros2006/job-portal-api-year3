import api from './api';

export const loginUser = (credentials) => api.post('/auth/login.php', credentials);
export const registerUser = (userData) => api.post('/auth/register.php', userData);
export const logoutUser = () => api.post('/auth/logout.php');

export const updateProfile = (data) => api.post('/auth/update_profile.php', data);
export const changePassword = (data) => api.post('/auth/change_password.php', data);