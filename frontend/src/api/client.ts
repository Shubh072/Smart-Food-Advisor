import axios, { type AxiosInstance } from 'axios';
import { useAuthStore } from '../store/authStore';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const client: AxiosInstance = axios.create({
    baseURL: BASE_URL,
    timeout: 10000,
    headers: { 'Content-Type': 'application/json' },
});

// Request interceptor — attach JWT
client.interceptors.request.use((config) => {
    const token = useAuthStore.getState().accessToken;
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

// Response interceptor — auto-refresh on 401
client.interceptors.response.use(
    (res) => res,
    async (error) => {
        if (error.response?.status === 401) {
            const refreshToken = useAuthStore.getState().refreshToken;
            if (refreshToken) {
                const { data } = await axios.post(`${BASE_URL}/auth/refresh`, { refresh_token: refreshToken });
                useAuthStore.getState().setTokens(data.access_token, data.refresh_token);
                error.config.headers.Authorization = `Bearer ${data.access_token}`;
                return client(error.config);
            }
        }
        return Promise.reject(error);
    }
);

export default client;
