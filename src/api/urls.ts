// urls.ts
const requiredEnv = (key: string): string =>{
    const value = import.meta.env[key as keyof ImportMetaEnv];
    if(!value){
        throw new Error(`Se requiere una variable de entorno: ${key}`);
    }
    return value;
}

export const AUTH_URL = requiredEnv("VITE_API_URL");
export const  VITE_USUARIO_URL = requiredEnv("VITE_USUARIO_URL");
export const VITE_IMAGEN_URL = requiredEnv("VITE_IMAGEN_URL");