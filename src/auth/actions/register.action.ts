import { tiendaApi } from "../../api/api";
import { VITE_REGISTER_URL } from "../../api/urls"
import type { AuthResponse } from "../../interfaces/responses/auth.response"

export const registroAction = async (nombre: string, username: string, email: string, password: string) => {
    try {
        // const BASE_URL = import.meta.env.VITE_API_URL;
        const { data } = await tiendaApi.post<AuthResponse>(VITE_REGISTER_URL, {
            nombre,
            username,
            email,
            password
        });

        return data;
    } catch (error) {
        throw error;
    }
}