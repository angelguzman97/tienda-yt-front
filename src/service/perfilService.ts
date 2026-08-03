import { tiendaApi } from "../api/api";
import { VITE_IMAGEN_URL, VITE_UPDATE_USUARIO_URL, VITE_USUARIO_URL } from "../api/urls";
import type { PerfilPayload } from "../interfaces/payloads/perfil.payload";
import type { PerfilResponse } from "../interfaces/responses/perfil.response";

export const getPerfilUsuarioService = async () => {
    const { data } = await tiendaApi.get<PerfilResponse>(VITE_USUARIO_URL);

    return {
        ...data,
        imagenUrl: `${VITE_IMAGEN_URL} ${data.imagenUrl}`
    };
}

export const updatePerfilService = async (perfilPayload: PerfilPayload, token: string) => {
    const { data } = await tiendaApi.post<PerfilResponse>(VITE_UPDATE_USUARIO_URL, perfilPayload, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return {
        ...data,
        imagenUrl: `${VITE_IMAGEN_URL} ${data.imagenUrl}`
    };
}