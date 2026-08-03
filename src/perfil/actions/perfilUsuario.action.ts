
import type { PerfilPayload } from "../../interfaces/payloads/perfil.payload";
import type { PerfilResponse } from "../../interfaces/responses/perfil.response";
import { getPerfilUsuarioService, updatePerfilService } from "../../service/perfilService";

export const getPerfilUsuarioAction = async (): Promise<PerfilResponse> => {
    return getPerfilUsuarioService();
}

export const actualizarUsuarioAction = async (perfilPayload: PerfilPayload) => {

    const token = localStorage.getItem('token');

    return await updatePerfilService(perfilPayload, token || "");

}