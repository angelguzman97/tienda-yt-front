import { tiendaApi } from "../../api/api"
import { VITE_LOGIN_URL } from "../../api/urls"
import type { AuthResponse } from "../../interfaces/responses/auth.response"

export const loginAction = async (username: string, password: string) => {
    try {
        const { data } = await tiendaApi.post<AuthResponse>(VITE_LOGIN_URL, {
            username,
            password
        });

        localStorage.setItem('token', data.token);

        return data;
    } catch (error) {
        throw error
    }
}