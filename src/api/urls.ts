// urls.ts
const requiredEnv = (key: string): string => {
    const value = import.meta.env[key as keyof ImportMetaEnv];
    if (!value) {
        throw new Error(`Se requiere una variable de entorno: ${key}`);
    }
    return value;
}

export const VITE_API_URL = requiredEnv("VITE_API_URL");
export const VITE_LOGIN_URL = requiredEnv("VITE_LOGIN_URL");
export const VITE_REGISTER_URL = requiredEnv("VITE_REGISTER_URL");
export const VITE_USUARIO_URL = requiredEnv("VITE_USUARIO_URL");
export const VITE_UPDATE_USUARIO_URL = requiredEnv("VITE_UPDATE_USUARIO_URL");
export const VITE_UPDATE_IMAGE_USUARIO_URL = requiredEnv("VITE_UPDATE_IMAGE_USUARIO_URL");
export const VITE_IMAGEN_URL = requiredEnv("VITE_IMAGEN_URL");