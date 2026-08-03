import { useEffect, useState } from "react"
import type { PerfilResponse } from "../interfaces/responses/perfil.response"
import { getPerfilUsuarioAction } from "../perfil/actions/perfilUsuario.action";

export const usePerfil = () => {
    const [perfil, setPeril] = useState<PerfilResponse>();
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>("");

    useEffect(() => {
        // setIsLoading(true);
        // getPerfilUsuarioAction()
        // .then(res => setPeril(res))
        // .catch(()=>setError("No se pudo cargar el perfil"))
        // .finally(()=>setIsLoading(false));

        const loadPerfil = async () => {
            try {
                const data = await getPerfilUsuarioAction();
                setPeril(data);
            } catch (error) {
                setError("No se pudo cargar perfil");
            } finally {
                setIsLoading(false);
            }
        };

        loadPerfil();
    }, []);

    return {
        perfil, isLoading, error
    }
}