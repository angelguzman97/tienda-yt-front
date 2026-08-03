import type { AuthResponse } from '../../interfaces/responses/auth.response'
import { tiendaApi } from '../../api/api';
import { VITE_USUARIO_URL } from '../../api/urls';

export const checkAuthAction = async (): Promise<AuthResponse> => {
    const token = localStorage.getItem('token');
    if (!token) throw new Error('No token found');

    try {
        const { data } = await tiendaApi.get<AuthResponse>(VITE_USUARIO_URL);
        localStorage.setItem('token', data.token);

        return data;
    } catch (error) {
        localStorage.removeItem('token');
        throw new Error('Token expired or not valid');
    }

}
