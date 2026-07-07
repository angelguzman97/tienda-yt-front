import { useEffect, useState } from "react"
import type { PerfilResponse } from "../responses/perfil.response"
import { getPerfilUsuarioAction } from "../perfil/actions/getPerfilUsuario.action";

export const usePerfil = ()=>{
    const [perfil, setPeril] = useState<PerfilResponse>();
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>("");

    useEffect(()=>{
        setIsLoading(true);
        getPerfilUsuarioAction()
        .then(res => setPeril(res))
        .catch(()=>setError("No se pudo cargar el perfil"))
        .finally(()=>setIsLoading(false));
    }, []);

    return {
        perfil, isLoading, error
    }
}