import { createContext, useContext, useState, type PropsWithChildren } from "react";
import type { User } from "../../interfaces/payloads/user.interface";
import { getPerfilUsuarioService } from "../../service/perfilService";

type AuthStatus = 'authenticated' | 'not-authenticated' | 'checking';

interface AuthContextProps {
    // State
    user: User | null;
    authStatus: AuthStatus;

    // getters
    isAdmin: () => boolean;

    //methods
    login: (user: User) => void;
    logout: () => void;
    checkAuthStatus: () => Promise<boolean>;
};

export const AuthContext = createContext({} as AuthContextProps);

const getUserFromLocalStorage = (): User | null => {
    const userStorage = localStorage.getItem("user");

    if (!userStorage) return null;

    try {
        return JSON.parse(userStorage) as User;
    } catch (error) {
        return null;
    }
}

export const AuthProvider = ({ children }: PropsWithChildren) => {

    const [user, setUser] = useState<User | null>(getUserFromLocalStorage);
    const [authStatus, setAuthStatus] = useState<AuthStatus>('checking');

    // Función privada
    const setAuthenticatedUser = (user: User) => {
        setUser(user);
        setAuthStatus("authenticated");
        localStorage.setItem("user", JSON.stringify(user));
    };


    const isAdmin = () => {
        const roles = user?.role || [];
        setAuthStatus("authenticated");
        return roles?.includes('admin');
    }


    const login = (userData: User) => {
        setUser(userData);
        setAuthStatus('authenticated');
        localStorage.setItem('user', JSON.stringify(userData));
    };

    const logout = () => {
        setUser(null);
        setAuthStatus('not-authenticated');
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        window.location.replace('/login');
    };

    const checkAuthStatus = async () => {
        const token = localStorage.getItem("token");

        if (!token) {
            setUser(null);
            setAuthStatus('not-authenticated');
            return false;
        }

        try {
            const perfil = await getPerfilUsuarioService();

            setAuthenticatedUser({
                id: perfil.id.toString(),
                username: perfil.username,
                nombre: perfil.nombre,
                email: perfil.email,
            });

            return true;
        } catch (error) {
            logout();

            return false;
        }
    };

    return (
        <AuthContext.Provider value={{
            // state
            user: user || null,
            authStatus: authStatus,
            isAdmin: isAdmin,
            checkAuthStatus: checkAuthStatus,
            //methods
            login: login,
            logout: logout,

        }}>
            {children}

        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext);