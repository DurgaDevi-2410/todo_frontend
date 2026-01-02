import axios from 'axios';
import { jwtDecode } from 'jwt-decode';

const api = axios.create({
    baseURL:`${import.meta.env.VITE_API_URL}/api/`,
});

api.interceptors.request.use(
    async (config) => {
        const token = localStorage.getItem('access');
        if (token) {
            const decoded = jwtDecode(token);
            const now = Date.now() / 1000;

            // If token expired, try to refresh
            if (decoded.exp < now) {
                try {
                    const refresh = localStorage.getItem('refresh');
                    const response = await axios.post( `${import.meta.env.VITE_API_URL}/api/token/refresh/`, {
                        refresh: refresh
                    });
                    localStorage.setItem('access', response.data.access);
                    config.headers.Authorization = `Bearer ${response.data.access}`;
                } catch (error) {
                    console.error("Token refresh failed", error);
                    localStorage.removeItem('access');
                    localStorage.removeItem('refresh');
                    window.location.href = '/login';
                }
            } else {
                config.headers.Authorization = `Bearer ${token}`;
            }
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;
