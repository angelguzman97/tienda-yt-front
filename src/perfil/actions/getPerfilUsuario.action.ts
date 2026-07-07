
import type { PerfilResponse } from "../../responses/perfil.response";
import { getPerfilUsuarioService } from "../../service/perfilService";

export const getPerfilUsuarioAction = async (): Promise<PerfilResponse> => {
    const token = localStorage.getItem("token");
    return getPerfilUsuarioService(token!);
}