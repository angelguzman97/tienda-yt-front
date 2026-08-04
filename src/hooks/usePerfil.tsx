import { useEffect, useState } from "react"
import type { PerfilResponse } from "../interfaces/responses/perfil.response"
import { getPerfilUsuarioAction } from "../perfil/actions/perfilUsuario.action";

export const usePerfil = () => {
    const [perfil, setPerfil] = useState<PerfilResponse>();
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>("");

    // setIsLoading(true);
    // getPerfilUsuarioAction()
    // .then(res => setPeril(res))
    // .catch(()=>setError("No se pudo cargar el perfil"))
    // .finally(()=>setIsLoading(false));

    const loadPerfil = async () => {
        setIsLoading(true);

        try {
            const data = await getPerfilUsuarioAction();
            setPerfil({ ...data, imagenUrl: data.imagenUrl });
        } catch (error) {
            setError("No se pudo cargar perfil");
        } finally {
            setIsLoading(false);
        }
    };
    useEffect(() => {
        loadPerfil();
    }, []);

    return {
        perfil, isLoading, error, refetch: loadPerfil
    }
}