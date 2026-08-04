
import type { PerfilPayload } from "../../interfaces/payloads/perfil.payload";
import type { PerfilResponse } from "../../interfaces/responses/perfil.response";
import { getPerfilUsuarioService, updateImagePerfilService, updatePerfilService } from "../../service/perfilService";

export const getPerfilUsuarioAction = async (): Promise<PerfilResponse> => {

    return await getPerfilUsuarioService();
};

export const actualizarUsuarioAction = async (perfilPayload: PerfilPayload) => {

    return await updatePerfilService(perfilPayload);

};

export const actualizarImagenPerfilAction = async (image: File) => {

    return await updateImagePerfilService(image);
}