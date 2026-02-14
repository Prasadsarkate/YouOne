import axios from 'axios';

// Create axios instance with base URL pointing to your PHP backend
const api = axios.create({
    baseURL: import.meta.env.PROD ? '/youone/api' : 'http://localhost/youone/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add a request interceptor to include the Auth Token in headers
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('auth_token');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add a response interceptor to handle auth errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            // Clear token and redirect to login if 401 Unauthorized
            localStorage.removeItem('auth_token');
            // Only redirect if not already on login page
            if (!window.location.pathname.includes('/login')) {
                window.location.href = '/login';
            }
        }
        return Promise.reject(error);
    }
);

export const userApi = {
    getProfile: async () => {
        const response = await api.get('/user/profile.php');
        return response.data;
    },
    updateProfile: async (data: any) => {
        const response = await api.post('/user/profile.php', data);
        return response.data;
    },
    uploadAvatar: async (file: File) => {
        const formData = new FormData();
        formData.append('avatar', file);
        const response = await api.post('/user/avatar.php', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return response.data;
    },
};

export const chatApi = {
    joinWaitingRoom: async (peerId: string, interests: string[] = [], language: string = 'en') => {
        const response = await api.post('/chat/join.php', { peer_id: peerId, interests, language });
        return response.data;
    },
    pollPartner: async (peerId: string, language: string = 'en') => {
        const response = await api.post('/chat/poll.php', { peer_id: peerId, language });
        return response.data;
    },
    updateStatus: async (peerId: string, action: 'connect' | 'disconnect') => {
        const response = await api.post('/chat/connect.php', { peer_id: peerId, action });
        return response.data;
    },
    leaveWaitingRoom: async (peerId: string) => {
        const response = await api.post('/chat/leave.php', { peer_id: peerId });
        return response.data;
    },
};

export default api;
