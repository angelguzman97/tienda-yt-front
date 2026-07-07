// api.ts
import axios from "axios";
import { AUTH_URL } from "./urls";

const tiendaApi = axios.create({
    baseURL: AUTH_URL,
});

tiendaApi.interceptors.request.use((config)=>{
    const token = localStorage.getItem('token');
    if(token){
        config.headers.Authorization = `Bearer ${token}`;
    };
return config;
});

export {tiendaApi};