import { tiendaApi } from "../../api/api"
import { AUTH_URL } from "../../api/urls"
import type { AuthResponse } from "../../responses/auth.response"

export const loginAction = async (username: string, password: string) => {
    try {
        const { data } = await tiendaApi.post<AuthResponse>(`${AUTH_URL}/auth/login`, {
            username,
            password
        });

        localStorage.setItem('token', data.token);

        return data;
    } catch (error) {
        throw error
    }
}