// api.ts
import axios from "axios";

export const tiendaApi = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
});

tiendaApi.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    };
    return config;
});

// Para cuando caduque la sesion
tiendaApi.interceptors.response.use(
    response => response,
    error => {
        if (error.response.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');

            window.location.replace('/login');
        }
        return Promise.reject(error);
    }
);

