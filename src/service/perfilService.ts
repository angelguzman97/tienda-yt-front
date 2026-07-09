import { tiendaApi } from "../api/api";
import { VITE_IMAGEN_URL, VITE_USUARIO_URL } from "../api/urls";
import type { PerfilResponse } from "../responses/perfil.response";

export const getPerfilUsuarioService = async () => {
    const { data } = await tiendaApi.get<PerfilResponse>(VITE_USUARIO_URL);

    return {
        ...data,
        imagenUrl: `${VITE_IMAGEN_URL} ${data.imagenUrl}`
    };
}