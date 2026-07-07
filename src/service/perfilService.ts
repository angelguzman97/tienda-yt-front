import { tiendaApi } from "../api/api";
import { VITE_IMAGEN_URL, VITE_USUARIO_URL } from "../api/urls";
import type { PerfilResponse } from "../responses/perfil.response";

export const getPerfilUsuarioService = async (token: string) => {
    const { data } = await tiendaApi.get<PerfilResponse>(VITE_USUARIO_URL, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return {
        ...data,
        imagenUrl: `${VITE_IMAGEN_URL} ${data.imagenUrl}`
    };
}